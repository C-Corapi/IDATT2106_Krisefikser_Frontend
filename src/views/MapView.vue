<!-- src/views/MapView.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TheMap from '../components/TheMap.vue'

// Dummy fetch for markers
interface Marker {
  id: number
  name: string
  latitude: number
  longitude: number
  category: string
  description: string
}

const fetchMarkers = async (): Promise<Marker[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: 'Marker One',
          latitude: 59.91,
          longitude: 10.75,
          category: 'Husstand',
          description: 'Per og pål'
        },
        {
          id: 2,
          name: 'Marker Two',
          latitude: 60.39,
          longitude: 5.32,
          category: 'Husstand 2',
          description: 'Espen askeladd'
        }
      ])
    }, 500)
  })
}

// Dummy fetch for events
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

const fetchEvents = async (): Promise<Event[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          eventId: 101,
          eventType: 'Radiation',
          description: 'Nuclear spill event',
          latitude: 59.92,
          longitude: 10.76,
          radius: 2,
          crisisLevel: 3,
          startTime: Date.now(),
          endTime: Date.now() + 100000
        },
        {
          eventId: 102,
          eventType: 'Flooding',
          description: 'Severe flooding in Bergen',
          latitude: 60.4,
          longitude: 5.3,
          radius: 5,
          crisisLevel: 2,
          startTime: Date.now(),
          endTime: Date.now() + 200000
        }
      ])
    }, 500)
  })
}

// State
const markers = ref<any[]>([])
const events = ref<any[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    loading.value = true
    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      fetchMarkers(),
      fetchEvents()
    ])
    markers.value = fetchedMarkers
    events.value = fetchedEvents
    console.log('Markers:', markers.value)
    console.log('Events:', events.value)
  } catch (err: any) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div v-if="loading" class="loading">Loading map...</div>
  <div v-else-if="error" class="error">{{ error }}</div>
  <TheMap v-else :markers="markers" :events="events" />
</template>

<style scoped>
.loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.2rem;
  color: #333;
}

.error {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: red;
  text-align: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
}
</style>
