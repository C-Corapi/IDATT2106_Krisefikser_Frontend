<script setup lang="ts">
import { ref, onMounted, computed, h, watch, type Ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import L from 'leaflet';
import { LMap, LTileLayer, LMarker } from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';
import { iconComponents as mapIcons } from '../composables/useMapIcons.ts';
import type { MarkerDto } from '@/types/dto/MarkerDto.ts';


type EventCategoryKey = keyof typeof mapIcons;

interface Event {
  eventId: number;
  description: string;
  eventType: EventCategoryKey;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: number;
  startTime: number;
  endTime: number;
}

// Props
const props = defineProps<{
  markers: MarkerDto[];
  events?: Event[];
  center?: [number, number] | undefined;
  zoom?: number;
}>();

// Reactive variables
const selectedItem = ref<MarkerDto | Event | null>(null);
const selectedType = ref<'marker' | 'event' | null>(null);
const isMounted = ref(false);
const userCoordinates = ref<[number, number] | null>(null);
const centerCoordinates = ref<[number, number]>([63.43, 10.39]); // DEFAULT CENTER (TRONDHEIM)

// Types for Leaflet Icon
type LeafletAnyIcon = L.Icon | L.DivIcon;

// Function to create map icons dynamically based on type (marker or event)
const createMapIcon = async (
  type: 'marker' | 'event',
  key: string
): Promise<L.Icon<L.IconOptions>> => {
  const iconSize: [number, number] = [40, 40];
  const iconAnchor: [number, number] = [20, 40];

  let iconHtml: string;

  // Try to find the component for the key directly
  if (key in mapIcons) {
    const vnode = h(mapIcons[key as keyof typeof mapIcons]);
    iconHtml = await renderToString(vnode);
  } else {
    // Fallback icon if not found
    iconHtml = `<img src="https://cdn-icons-png.flaticon.com/512/564/564619.png" width="40" height="40" />`;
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


// Method to show overlay for either marker or event
const showOverlay = (item: MarkerDto | Event, type: 'marker' | 'event') => {
  selectedItem.value = item;
  selectedType.value = type;
};

// Close overlay
const closeOverlay = () => {
  selectedItem.value = null;
  selectedType.value = null;
};

// Only show event markers if icon is ready
const showEvents = computed(() => !!Object.keys(eventIcons.value).length);

// Mount event and marker icons
onMounted(async () => {

  isMounted.value = true;
  console.log('Markers: ', props.markers)
  // await getUserLocation();

  // Setup marker icons
  for (const marker of props.markers) {
    console.log('Marker:', marker);
    if (!markerIcons.value[marker.category]) {
      markerIcons.value[marker.category] = await createMapIcon('marker', marker.category);
    }
  }

  // Setup event icons based on event types
  for (const event of props.events ?? []) {
    if (!eventIcons.value[event.eventType]) {
      eventIcons.value[event.eventType] = await createMapIcon('event', event.eventType);
    }
  }
});

</script>


<template>
  <div class="map-container">
    <LMap
      v-if="isMounted"
      :key="'minimap'"
      :zoom="props.zoom || 13.5"
      :center="props.center || centerCoordinates"
      :options="{ attributionControl: false}"
    >
      <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <!-- Markers for each category -->
      <LMarker
        v-for="marker in props.markers"
        :key="marker.id"
        :lat-lng="[marker.latitude, marker.longitude]"
        :icon="markerIcons[marker.category]"
        @click="showOverlay(marker, 'marker')"
      />

      <!-- Event markers -->
      <LMarker
        v-if="showEvents"
        v-for="event in props.events"
        :key="'event-' + event.eventId"
        :lat-lng="[event.latitude, event.longitude]"
        :icon="eventIcons[event.eventType]"
        @click="showOverlay(event, 'event')"
      />

      <!-- User location marker -->
      <LMarker
        v-if="userCoordinates"
        :lat-lng="userCoordinates"
        :icon="L.icon({ iconUrl: 'https://cdn-icons-png.flaticon.com/512/564/564619.png', iconSize: [40, 40], iconAnchor: [20, 40] })"
      />

      <!-- Overlay to show selected item details -->
      <div v-if="selectedItem" class="overlay" @click.self="closeOverlay">
        <div class="overlay-content">
          <template v-if="selectedType === 'marker'">
            <h2>{{ (selectedItem as MarkerDto).name }}</h2>
            <p><strong>Category:</strong> {{ (selectedItem as MarkerDto).category }}</p>
            <p><strong>Description:</strong> {{ (selectedItem as MarkerDto).description }}</p>
            <p><strong>Latitude:</strong> {{ (selectedItem as MarkerDto).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as MarkerDto).longitude }}</p>
          </template>
          <template v-else-if="selectedType === 'event'">
            <h2>{{ (selectedItem as Event).eventType }}</h2>
            <p><strong>Description:</strong> {{ (selectedItem as Event).description }}</p>
            <p><strong>Crisis Level:</strong> {{ (selectedItem as Event).crisisLevel }}</p>
            <p><strong>Radius:</strong> {{ (selectedItem as Event).radius }} km</p>
            <p><strong>Start:</strong> {{ new Date((selectedItem as Event).startTime).toLocaleString() }}</p>
            <p><strong>End:</strong> {{ new Date((selectedItem as Event).endTime).toLocaleString() }}</p>
            <p><strong>Latitude:</strong> {{ (selectedItem as Event).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as Event).longitude }}</p>
          </template>
          <button class="close-button" @click="closeOverlay">✕</button>
        </div>
      </div>
    </LMap>
  </div>
</template>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  aspect-ratio: 16/9;
  border-radius: 10px;
  overflow: hidden;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.overlay-content {
  position: relative;
  width: 300px;
  max-height: 80%;
  overflow-y: auto;
  background: var(--color-accent-2);
  padding: 1rem;
  border-radius: 10px;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  background: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}
</style>
