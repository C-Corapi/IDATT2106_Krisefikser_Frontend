<script setup lang="ts">
import { ref, onMounted, h, watch } from 'vue';
import { renderToString } from 'vue/server-renderer';
import L from 'leaflet';
import { LMap, LTileLayer, LMarker, LCircle} from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';
import { iconComponents as mapIcons } from '../../util/useMapIcons.ts';
import type { Marker } from '@/types/Marker';
import type { Event } from '@/types/Event.ts';
import { CRISIS_COLORS } from '../../util/useMapIcons.ts';

// Props
const props = defineProps<{
  markers: Marker[];
  events: Event[];
  zoom?: number;
  center?: [number, number] | null;
  isAdmin: boolean;
}>();

// Emit selectedItem to the parent (MapView)
const emit = defineEmits<{
  (e: 'update:selectedItem', item: Marker | Event): void;
  (e: 'edit', item: Marker | Event): void;
  (e: 'close'): void;
}>();

const handleItemSelect = (item: Marker | Event) => {
  emit('update:selectedItem', item); // Emit the event
  console.log('THEMAP SELECTEDITEM:', item);
};

const isMounted = ref(false);
const markerIcons = ref<Record<string, L.Icon<L.IconOptions>>>({});
const eventIcons = ref<Record<string, L.Icon<L.IconOptions>>>({});
const leafletMap = ref<any>(null)

const refMarkers = ref<Marker[]>(props.markers);
const refEvents = ref<Event[]>(props.events);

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

// Watch for changes in markers and events to update icons
const updateIcons = async () => {
  // Update marker icons
  for (const marker of refMarkers.value) {
    if (!markerIcons.value[marker.category]) {
      markerIcons.value[marker.category] = await createMapIcon('marker', marker.category);
    }
  }

  // Update event icons
  for (const event of refEvents.value) {
    if (!eventIcons.value[event.eventCategory]) {
      eventIcons.value[event.eventCategory] = await createMapIcon('event', event.eventCategory);
    }
  }
};

watch(
  () => props.markers,
  (newMarkers) => {
    refMarkers.value = newMarkers;
    updateIcons(); // Update icons when markers change
  },
  { immediate: true, deep: true }
);

watch(
  () => props.events,
  (newEvents) => {
    refEvents.value = newEvents;
    updateIcons(); // Update icons when events change
  },
  { immediate: true, deep: true }
);

// MAP OPTIONS
const userCoordinates = ref<[number, number] | null>(null);
const centerCoordinates = ref<[number, number]>([63.42, 10.4]); // DEFAULT CENTER (TRONDHEIM: 63.42, 10.4)
const initialZoom = 13; // DEFAULT ZOOM LEVEL (13)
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

// Mount event and marker icons
onMounted(async () => {
  isMounted.value = true;
  await updateIcons(); // Update icons when the component is mounted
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
        v-for="(marker, index) in refMarkers"
        :key="`${marker.name}-${marker.description}-${marker.latitude}-${marker.longitude}`"
        :lat-lng="[marker.latitude, marker.longitude]"
        :icon="markerIcons[marker.category]"
        @click="() => {
          handleItemSelect(marker);
        }"
      />

      <!-- EVENTS (krisetilstander, e.g. brann) -->
      <LMarker
        v-for="(event) in refEvents"
        :key="`${event.id}-${event.description}-${event.eventCategory}-${event.latitude}-${event.longitude}-${event.radius}-${event.crisisLevel}-${event.startTime.toISOString()}-${event.endTime.toISOString()}`"
        :lat-lng="[event.latitude, event.longitude]"
        :icon="eventIcons[event.eventCategory]"
        @click="() => {
          handleItemSelect(event);
        }"
      />

      <!-- EVENT RADIUS CIRCLES -->
      <l-circle
        v-for="event in refEvents"
        :key="'circle-' + event.description"
        :lat-lng="[event.latitude, event.longitude]"
        :radius="event.radius"
        :color="CRISIS_COLORS[event.crisisLevel]"
        :fill-color="CRISIS_COLORS[event.crisisLevel]"
        :fill-opacity="0.4"
        :weight="4"
        :dash-array="'20'"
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
