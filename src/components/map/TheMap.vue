<script setup lang="ts">
import { ref, onMounted, h, watch } from 'vue';
import { renderToString } from 'vue/server-renderer';
import L from 'leaflet';
import { LMap, LTileLayer, LMarker, LCircle} from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';
import { iconComponents as mapIcons } from '../../util/useMapIcons.ts';
import MapItemDetail from './MapItemDetail.vue';
import type { Marker } from '@/types/Marker';
import type { Event } from '@/types/Event.ts';
import { CRISIS_LEVELS } from '../../util/useMapIcons.ts';
import { useUserStore } from '@/stores/userStore.ts';
import { isAuthenticated } from '@/services/jwtService.ts';
import type { UpdateLocationDto } from '@/types/dto/UpdateLocationDto.ts';
import { publishMyLocation } from '@/api/householdLocations.ts';
import { createWsClient } from '@/api/client/wsClient.ts';
import { setUserDecisionForLocationSharing } from '@/api/geolocation.ts';
import userService from '@/services/userService.ts';

// Props
const props = defineProps<{
  selectedItem: Marker | Event | null;
  markers: Marker[];
  events: Event[];
  zoom?: number;
  center?: [number, number] | null;
  isAdmin: boolean;
}>();



// Emit selectedItem to the parent (MapView)
const emit = defineEmits(['update:selectedItem', 'edit', 'close']);

const handleItemSelect = (item: Marker | Event) => {
  console.log('TheMap selectedItem:', item); // This is to log the selected item for debugging
  emit('update:selectedItem', item); // Emit the event
};

const isMounted = ref(false);

// MAP OPTIONS
const userCoordinates = ref<[number, number] | null>(null);
const centerCoordinates = ref<[number, number]>([63.42, 10.4]); // DEFAULT CENTER (TRONDHEIM: 63.42, 10.4)
const initialZoom = 13; // DEFAULT ZOOM LEVEL (3)
const mapOptions = ref({
  maxBounds: [
    [57, 2], // Southwest corner of Norway
    [71.5, 34] // Northeast corner of Norway
  ] as L.LatLngBoundsExpression,
  maxBoundsViscosity: 2.0, // Viscosity for max bounds
  minZoom: 5, // Minimum zoom level
  wheelDebounceTime: 200,
  wheelPxPerZoomLevel: 2000, // Pixels per zoom level
  fadeAnimation: true,
  zoomAnimationThreshold: 200000000,
});

// Function to create map icons dynamically based on type (marker or event)
const createMapIcon = async (
  type: 'marker' | 'event',
  key: string,
): Promise<L.Icon<L.IconOptions>> => {

  const iconAnchor: [number, number] = [17, 18]; // Center the icon at the coordinate
  const iconSize: [number, number] = [30, 30];

  let iconHtml: string;

  // Try to find the component for the key directly
  if (key in mapIcons) {
    const vnode = h(mapIcons[key as keyof typeof mapIcons]);
    iconHtml = await renderToString(vnode);
  } else {
    // Fallback icon if not found
    iconHtml = `<img src="https://cdn-icons-png.flaticon.com/512/564/564619.png" width="30" height="30" />`;
  }

  return new L.DivIcon({
    html: iconHtml,
    className: '',
    iconSize,
    iconAnchor,
    popupAnchor: [0, -40],
  }) as unknown as L.Icon<L.IconOptions>;
};

// Reactive map icon storage for markers and events
const markerIcons = ref<Record<string, L.Icon<L.IconOptions>>>({});
const eventIcons = ref<Record<string, L.Icon<L.IconOptions>>>({});

// OVERLAY HANDLING
const leafletMap = ref<any>(null);

// Close overlay
const closeOverlay = () => {
  emit('close');
};

let lastLat: number | null = null;
let lastLng: number | null = null;

const threshold = 0.00001;
if (typeof navigator !== 'undefined' && navigator.geolocation?.watchPosition) {
  navigator.geolocation.watchPosition((position) => {
    const { latitude, longitude } = position.coords;
    if (
      lastLat !== null &&
      lastLng !== null &&
      Math.abs(latitude - lastLat) < threshold &&
      Math.abs(longitude - lastLng) < threshold
    ) {
      // Ignore updates with minimal change
      return;
    }
    lastLat = latitude;
    lastLng = longitude;
    const userStore = useUserStore();

    const email = userStore.email;
    if (isAuthenticated.value && email) {
      const location: UpdateLocationDto = {
        email: email,
        latitude,
        longitude,
      };
      publishMyLocation(location);
    }
  })
}

// Mount event and marker icons
onMounted(async () => {
  isMounted.value = true;

  createWsClient().then(() => {
  if (isAuthenticated.value) {
    setUserDecisionForLocationSharing()
    userService.fetchCurrentUser()
  }
})

  // Load marker icons
  for (const marker of props.markers) {
    if (!markerIcons.value[marker.category]) {
      markerIcons.value[marker.category] = await createMapIcon('marker', marker.category);
    }
  }

  // Load event icons
  for (const event of props.events) {
    if (!eventIcons.value[event.eventCategory]) {
      eventIcons.value[event.eventCategory] = await createMapIcon('event', event.eventCategory);
    }
  }
  // Log the time for events with the category "BRANN"
  for (const event of props.events) {
    if (event.eventCategory === 'BRANN') {
      console.log(`FIRST LOAD Start Time for BRANN: ${event.startTime}`);
      console.log(`FIRST LOAD End Time for BRANN: ${event.endTime}`);
    }
  }
});

// Watch for changes in props.events to handle new events dynamically
watch(
  () => props.events,
  async (newEvents, oldEvents) => {
    // Identify new events by comparing with old events
    const newEventCategories = newEvents
      .filter((event) => !oldEvents?.some((oldEvent) => oldEvent === event))
      .map((event) => event.eventCategory);

    // Generate icons for new event categories
    for (const category of new Set(newEventCategories)) {
      if (!eventIcons.value[category]) {
        console.log(`Generating icon for new event category: ${category}`);
        eventIcons.value[category] = await createMapIcon('event', category);
      }
    }
  },
  { deep: true }
);

watch(
  () => props.markers,
  async (newMarkers, oldMarkers) => {
    // Identify new markers by comparing with old markers
    const newMarkerCategories = newMarkers
      .filter((marker) => !oldMarkers?.some((oldMarker) => oldMarker === marker))
      .map((marker) => marker.category);

    // Generate icons for new marker categories
    for (const category of new Set(newMarkerCategories)) {
      if (!markerIcons.value[category]) {
        console.log(`Generating icon for new marker category: ${category}`);
        markerIcons.value[category] = await createMapIcon('marker', category);
      }
    }
  },
  { deep: true }
)

// Watch for changes in props.selectedItem to update the local selected item
watch(() => props.selectedItem, (newVal) =>{
  const map = leafletMap.value?.leafletObject;
  if (map) {
    if (newVal) {
      map.scrollWheelZoom.disable();
    } else {
      map.scrollWheelZoom.enable();
    }
  }
});
</script>

<template>
  <div class="map-container">
    <LMap
      ref="leafletMap"
      v-if="isMounted"
      :zoom="props.zoom || initialZoom"
      :center="userCoordinates || props.center || centerCoordinates"
      :options="mapOptions"
    >
      <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <!-- MARKERS (posisjoner, e.g. hus) -->
      <LMarker
        v-for="marker in props.markers"
        :key="'marker-' + marker.id"
        :lat-lng="[marker.latitude, marker.longitude]"
        :icon="markerIcons[marker.category]"
        @click="() => {
          handleItemSelect(marker);
        }"
      />

      <!-- EVENTS (krisetilstander, e.g. brann) -->
      <LMarker
        v-for="event in props.events"
        :key="'event-' + event.description"
        :lat-lng="[event.latitude, event.longitude]"
        :icon="eventIcons[event.eventCategory]"
        @click="() => {
          handleItemSelect(event);
        }"
      />

      <!-- EVENT RADIUS CIRCLES -->
      <l-circle
        v-for="event in props.events"
        :key="'circle-' + event.description"
        :lat-lng="[event.latitude, event.longitude]"
        :radius="event.radius"
        :color="CRISIS_LEVELS[event.crisisLevel]"
        :fill-color="CRISIS_LEVELS[event.crisisLevel]"
        :fill-opacity="0.4"
        :weight="4"
        :dash-array="'20'"
      />

      <!-- USER CURRENT LOCATION MARKER -->
      <LMarker
        v-if="userCoordinates"
        :lat-lng="userCoordinates"
        :icon="L.icon({ iconUrl: 'https://cdn-icons-png.flaticon.com/512/564/564619.png', iconSize: [40, 40], iconAnchor: [20, 40] })"
      />

      <!-- OVERLAY SHOWING ITEM DETAILS WHEN CLICKED -->
      <MapItemDetail
        :selected-item="selectedItem"
        :is-admin="props.isAdmin"
        @close="closeOverlay"
        @edit="(item) => emit('edit', item)"
      />
    </LMap>
  </div>
</template>

<style scoped>
.map-container {
  position: absolute;  /* ← absolutely fill the parent .map-area */
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
}
</style>
