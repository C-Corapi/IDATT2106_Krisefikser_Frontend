<script setup lang="ts">
import { ref, onMounted, computed, h, watch, type Ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import L from 'leaflet';
import { LMap, LTileLayer, LMarker, LCircle} from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';
import { iconComponents as mapIcons } from '../../composables/useMapIcons.ts';
import { CRISIS_LEVELS } from '../../composables/useMapIcons.ts';

// Interfaces for Marker and Event
interface Marker {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  category: keyof typeof mapIcons;
  description: string;
}

type EventCategoryKey = keyof typeof mapIcons;

interface Event {
  eventId: number;
  description: string;
  eventType: EventCategoryKey;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  startTime: number;
  endTime: number;
}

// Props
const props = defineProps<{
  markers: Marker[];
  events: Event[];
  zoom?: number;
  center?: [number, number] | undefined;
}>();

// Reactive variables
const selectedItem = ref<Marker | Event | null>(null);
const selectedType = ref<'marker' | 'event' | null>(null);
const isMounted = ref(false);
const userCoordinates = ref<[number, number] | null>(null);
const centerCoordinates = ref<[number, number]>([63.43, 10.39]); // DEFAULT CENTER (TRONDHEIM)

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


// Method to show overlay for either marker or event
const showOverlay = (item: Marker | Event, type: 'marker' | 'event') => {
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

  // await getUserLocation();

  // Setup marker icons
  for (const marker of props.markers) {
    if (!markerIcons.value[marker.category]) {
      markerIcons.value[marker.category] = await createMapIcon('marker', marker.category);
    }
  }

  // Setup event icons based on event types
  for (const event of props.events) {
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
      :zoom="props.zoom || 13.5"
      :center="userCoordinates || props.center || centerCoordinates"
    >
      <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <!-- Markers for each category -->
      <LMarker
        v-for="marker in props.markers"
        :key="'marker-' + marker.id"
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

      <!-- Event radius circles -->
      <l-circle
        v-for="event in props.events"
        :key="'circle-' + event.eventId"
        :lat-lng="[event.latitude, event.longitude]"
        :radius="event.radius"
        :color="CRISIS_LEVELS[event.crisisLevel]"
        :fill-color="CRISIS_LEVELS[event.crisisLevel]"
        :fill-opacity="0.4"
        :weight="4"
        :dash-array="'20'"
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
            <h2>{{ (selectedItem as Marker).name }}</h2>
            <p><strong>Category:</strong> {{ (selectedItem as Marker).category }}</p>
            <p><strong>Description:</strong> {{ (selectedItem as Marker).description }}</p>
            <p><strong>Latitude:</strong> {{ (selectedItem as Marker).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as Marker).longitude }}</p>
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
