<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import TheMap from '../components/TheMap.vue';

// Dummy fetch for markers
interface Marker {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  category: 'home' | 'hospital' | 'meeting_point' | 'firestation';
  description: string;
}

const fetchMarkers = async (): Promise<Marker[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: 'Husstanden til Per',
          latitude: 59.91,
          longitude: 10.75,
          category: 'home',
          description: 'Per og Pål'
        },
        {
          id: 2,
          name: 'City Hospital',
          latitude: 60.39,
          longitude: 5.32,
          category: 'hospital',
          description: 'Main medical facility'
        },
        {
          id: 3,
          name: 'Rendezvous Point',
          latitude: 60.40,
          longitude: 5.33,
          category: 'meeting_point',
          description: 'Emergency gathering location'
        },
        {
          id: 4,
          name: 'Bergen Fire Station',
          latitude: 60.41,
          longitude: 5.34,
          category: 'firestation',
          description: 'Firefighting unit'
        }
      ]);
    }, 500);
  });
};

// Dummy fetch for events
interface Event {
  eventId: number;
  description: string;
  eventType: 'Flooding' | 'Fire' | 'Earthquake' | 'Radiation';
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: number;
  startTime: number;
  endTime: number;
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
      ]);
    }, 500);
  });
};

// State
const markers = ref<Marker[]>([]);
const events = ref<Event[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const showMarkers = ref(true);
const showEvents = ref(true);

const filteredMarkers = computed(() => (showMarkers.value ? markers.value : []));
const filteredEvents = computed(() => (showEvents.value ? events.value : []));

onMounted(async () => {
  try {
    loading.value = true;
    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      fetchMarkers(),
      fetchEvents()
    ]);
    markers.value = fetchedMarkers;
    events.value = fetchedEvents;
    console.log('Markers:', markers.value);
    console.log('Events:', events.value);
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="map-wrapper">
    <!-- Sidebar -->
    <div class="sidebar">
      <h3>Filter</h3>
      <div class="filter-item">
        <label class="toggle-label">
          <input type="checkbox" v-model="showMarkers" class="toggle-input" />
          <span class="toggle-slider"></span>
          Show Markers
        </label>
      </div>
      <div class="filter-item">
        <label class="toggle-label">
          <input type="checkbox" v-model="showEvents" class="toggle-input" />
          <span class="toggle-slider"></span>
          Show Events
        </label>
      </div>
    </div>

    <!-- Map -->
    <div class="map-area">
      <div v-if="loading" class="loading">Loading map...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <TheMap v-else :markers="filteredMarkers" :events="filteredEvents" />
    </div>
  </div>
</template>

<style scoped>
.map-wrapper {
  display: flex;
  height: 100vh;
}

.sidebar {
  padding: 1rem;
  background: #f8f8f8;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 200px;
}

h3 {
  margin: 0 0 1rem;
  font-size: 1.2rem;
  color: #333;
}

.filter-item {
  margin-bottom: 1rem;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  color: #333;
  cursor: pointer;
}

.toggle-input {
  display: none;
}

.toggle-slider {
  position: relative;
  width: 40px;
  height: 20px;
  background: #ccc;
  border-radius: 20px;
  transition: background 0.3s;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.3s;
}

.toggle-input:checked + .toggle-slider {
  background: #4caf50;
}

.toggle-input:checked + .toggle-slider::before {
  transform: translateX(20px);
}

.map-area {
  flex: 1;
  position: relative;
}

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
