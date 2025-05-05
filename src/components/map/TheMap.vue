<script setup lang="ts">
import { ref, onMounted, computed, h, watch, type Ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import L from 'leaflet';
import { LMap, LTileLayer, LMarker, LCircle} from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';
import { iconComponents as mapIcons } from './useMapIcons.ts';
import MapItemDetail from './MapItemDetail.vue';
import type { MarkerDisplayDTO as Marker } from '@/types/dto/MarkerDto';
import type { Event } from '@/types/Event.ts';
import { CRISIS_LEVELS } from './useMapIcons.ts';

// Props
const props = defineProps<{
  markers: Marker[];
  events: Event[];
  zoom?: number;
  center?: [number, number] | undefined;
  isAdmin: boolean;
}>();

// Emit selectedItem to the parent (MapView)
const emit = defineEmits(['update:selectedItem']);

const handleItemSelect = (item: Marker | Event) => {
  console.log('Item selected:', item); // This is to log the selected item for debugging
  emit('update:selectedItem', item); // Emit the event
};

// Reactive variables
const selectedItem = ref<Marker | Event | null>(null);
const isMounted = ref(false);
const userCoordinates = ref<[number, number] | null>(null);
const centerCoordinates = ref<[number, number]>([60.6, 7]); // DEFAULT CENTER (TRONDHEIM: 63.43, 10.39)
const initialZoom = 6; // DEFAULT ZOOM LEVEL (13.5)

// Types for Leaflet Icon
type LeafletAnyIcon = L.Icon | L.DivIcon;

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
const userIcon = ref<L.Icon<L.IconOptions> | null>(null);

// User's location (if available)
const userLocation = ref<{
  latitude: number | null;
  longitude: number | null;
}>({
  latitude: null,
  longitude: null
});

// Fetch user location using geolocation API
const getUserLocation = () => {
  console.log('Attempting to fetch user location...');
  if (!navigator.geolocation) {
    console.error('Geolocation is not supported by this browser.');
    return;
  }

  console.log('Geolocation is supported by this browser.');

  // Options for geolocation request
  const options = {
    enableHighAccuracy: false,
    timeout: 10000, // 10 seconds timeout
    maximumAge: 0, // No cached position
  };

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      console.log('Successfully fetched user location:', { latitude, longitude });
      userCoordinates.value = [latitude, longitude];
      centerCoordinates.value = [latitude, longitude];
    },
    (error) => {
      console.error('Geolocation error:', error.message, { code: error.code });
      switch (error.code) {
        case error.PERMISSION_DENIED:
          console.error('Permission denied: User did not allow location access.');
          break;
        case error.POSITION_UNAVAILABLE:
          console.error('Position unavailable: Location could not be determined.');
          break;
        case error.TIMEOUT:
          console.error('Timeout: Geolocation request took too long.');
          break;
        default:
          console.error('Unknown geolocation error.');
          break;
      }
    },
    options
  );
};

// OVERLAY HANDLING
const leafletMap = ref<any>(null);

// Method to show overlay for either marker or event
const showOverlay = (item: Marker | Event, type: 'marker' | 'event') => {
  selectedItem.value = item;
};

// Close overlay
const closeOverlay = () => {
  selectedItem.value = null;
};

// Watch for changes in selected item to enable/disable scroll wheel zoom
watch(selectedItem, (newVal) => {
  const map = leafletMap.value?.leafletObject;
  if (map) {
    if (newVal) {
      map.scrollWheelZoom.disable();
    } else {
      map.scrollWheelZoom.enable();
    }
  }
});

// Only show if icon is ready
const isIconsLoaded = ref(false);

// Mount event and marker icons
onMounted(async () => {
  isMounted.value = true;
  console.log('map component mounted.');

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
});

// Watch for changes in props.events to handle new events dynamically
watch(
  () => props.events,
  async (newEvents, oldEvents) => {
    // Identify new events by comparing with old events
    const newEventCategories = newEvents
      .filter((event) => !oldEvents?.some((oldEvent) => oldEvent.id === event.id))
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
</script>


<template>
  <div class="map-container">
    <LMap
      ref="leafletMap"
      v-if="isMounted"
      :zoom="props.zoom || initialZoom"
      :center="userCoordinates || props.center || centerCoordinates"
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
          showOverlay(marker, 'marker');
          handleItemSelect(marker);
        }"
      />

      <!-- EVENTS (krisetilstander, e.g. brann) -->
      <LMarker
        v-for="event in props.events"
        :key="'event-' + event.id"
        :lat-lng="[event.latitude, event.longitude]"
        :icon="eventIcons[event.eventCategory]"
        @click="() => {
          showOverlay(event, 'event');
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
      />
    </LMap>
  </div>
</template>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
</style>
