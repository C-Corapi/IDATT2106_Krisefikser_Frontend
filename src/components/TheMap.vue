<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { LMap, LTileLayer, LMarker } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

interface Marker {
  id: number
  name: string
  latitude: number
  longitude: number
  category: string
  description: string
}

interface Event {
  eventId: number
  description: string
  eventType: string
  latitude: number
  longitude: number
  radius: number
  crisisLevel: number
  startTime: number
  endTime: number
}

const props = defineProps<{
  markers: Marker[]
  events: Event[]
  zoom?: number
  center?: [number, number]
}>()

const selectedItem = ref<Marker | Event | null>(null)
const selectedType = ref<'marker' | 'event' | null>(null)
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

// Create marker icons
const createMapIcon = (type: 'marker' | 'event', categoryOrType: string) => {
  const iconSize: [number, number] = [40, 40]
  const iconAnchor: [number, number] = [20, 40]

  const icons = {
    marker: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    event: 'https://cdn-icons-png.flaticon.com/512/564/564619.png',
  }

  const iconUrl = icons[type]

  return L.icon({
    iconUrl,
    iconSize,
    iconAnchor,
    popupAnchor: [0, -40],
    className: `${type}-icon`,
  })
}

const showOverlay = (item: Marker | Event, type: 'marker' | 'event') => {
  selectedItem.value = item
  selectedType.value = type
}

const closeOverlay = () => {
  selectedItem.value = null
  selectedType.value = null
}
</script>

<template>
  <div class="map-container">
    <LMap
      v-if="isMounted"
      :zoom="props.zoom || 5"
      :center="props.center || [59.91, 10.75]"
      style="height: 100%; width: 100%"
    >
      <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <!-- Marker icons -->
      <LMarker
        v-for="marker in props.markers"
        :key="'marker-' + marker.id"
        :lat-lng="[marker.latitude, marker.longitude]"
        :icon="createMapIcon('marker', marker.category)"
        @click="showOverlay(marker, 'marker')"
      />

      <!-- Event icons -->
      <LMarker
        v-for="event in props.events"
        :key="'event-' + event.eventId"
        :lat-lng="[event.latitude, event.longitude]"
        :icon="createMapIcon('event', event.eventType)"
        @click="showOverlay(event, 'event')"
      />
      <!-- Overlay shown when an item is selected -->
      <div v-if="selectedItem" class="overlay" @click.self="closeOverlay">
        <div class="overlay-content">
          <template v-if="selectedType === 'marker'">
            <h3>{{ (selectedItem as Marker).name }}</h3>
            <p><strong>Category:</strong> {{ (selectedItem as Marker).category }}</p>
            <p><strong>Description:</strong> {{ (selectedItem as Marker).description }}</p>
            <p><strong>Latitude:</strong> {{ (selectedItem as Marker).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as Marker).longitude }}</p>
          </template>
          <template v-else-if="selectedType === 'event'">
            <h3>{{ (selectedItem as Event).eventType }}</h3>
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
  width: 1000px;
  height: 700px;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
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
  background: white;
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
