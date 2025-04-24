<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import TheMap from '../components/TheMap.vue';

interface Marker {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  category: 'HJEM' | 'SYKEHUS' | 'MØTE_PUNKT' | 'BRANNSTASJON';
  description: string;
}

interface Event {
  eventId: number;
  description: string;
  eventType: 'OVERSVØMMELSE' | 'BRANN' | 'JORDSKJELV' | 'ATOMUHELL';
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: number;
  startTime: number;
  endTime: number;
}

const fetchMarkers = async (): Promise<Marker[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Husstanden til Per', latitude: 63.43, longitude: 10.39, category: 'HJEM', description: 'Per og Pål' },
        { id: 2, name: 'Trondheim Hospital', latitude: 63.425, longitude: 10.395, category: 'SYKEHUS', description: 'Main medical facility' },
        { id: 3, name: 'Meeting Point', latitude: 63.427, longitude: 10.385, category: 'MØTE_PUNKT', description: 'Emergency gathering location' },
        { id: 4, name: 'Trondheim Fire Station', latitude: 63.429, longitude: 10.38, category: 'BRANNSTASJON', description: 'Firefighting unit' }
      ]);
    }, 500);
  });
};

const fetchEvents = async (): Promise<Event[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { eventId: 101, eventType: 'ATOMUHELL', description: 'Nuclear spill event', latitude: 63.431, longitude: 10.391, radius: 2, crisisLevel: 3, startTime: Date.now(), endTime: Date.now() + 100000 },
        { eventId: 102, eventType: 'OVERSVØMMELSE', description: 'Severe flooding in Trondheim', latitude: 63.433, longitude: 10.393, radius: 5, crisisLevel: 2, startTime: Date.now(), endTime: Date.now() + 200000 },
        { eventId: 103, eventType: 'BRANN', description: 'Forest fire near Trondheim', latitude: 63.434, longitude: 10.388, radius: 3, crisisLevel: 4, startTime: Date.now(), endTime: Date.now() + 300000 },
        { eventId: 104, eventType: 'JORDSKJELV', description: 'Minor earthquake detected', latitude: 63.436, longitude: 10.386, radius: 1, crisisLevel: 1, startTime: Date.now(), endTime: Date.now() + 400000 }
      ]);
    }, 500);
  });
};

const markers = ref<Marker[]>([]);
const events = ref<Event[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const showMarkers = ref(true);
const showEvents = ref(true);

const markerCategoryFilters = ref({
  HJEM: true,
  SYKEHUS: true,
  MØTE_PUNKT: true,
  BRANNSTASJON: true,
  TILFLUKSROM: true,
  HJERTESTARTER: true,
  BENSIN_STASJON: true,
  MAT_STASJON: true,
  VANN_STASJON: true,
  INFORMASJONSENTER: true,
  UTSTYRSSENTRAL: true,
});

const eventTypeFilters = ref({
  OVERSVØMMELSE: true,
  JORDSKJELV: true,
  BRANN: true,
  ATOMUHELL: true,
  ORKAN: true,
  SKOGSBRANN: true,
  JORDSKRED: true,
  BOMBING: true,
  STRØMBRUDD: true,
  SYKDOMSUTBRUDD: true,
});

const filteredMarkers = computed(() =>
  showMarkers.value
    ? markers.value.filter(marker => markerCategoryFilters.value[marker.category])
    : []
);

const filteredEvents = computed(() =>
  showEvents.value
    ? events.value.filter(event => eventTypeFilters.value[event.eventType])
    : []
);

const formatLabel = (label: string) => {
  return label
    .toLowerCase() // Convert the whole label to lowercase
    .replace(/_/g, ' ') // Replace underscores with spaces
    .replace(/^\w/, char => char.toUpperCase()) // Capitalize the first letter of the first word only
    .replace(/\s\w/g, match => match.toUpperCase()); // Capitalize the first letter after every space
};


onMounted(async () => {
  try {
    loading.value = true;
    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      fetchMarkers(),
      fetchEvents()
    ]);
    markers.value = fetchedMarkers;
    events.value = fetchedEvents;
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="map-wrapper">
    <aside class="sidebar">
      <h2>Filters</h2>
      <div v-for="(enabled, category) in markerCategoryFilters" :key="category" class="filter-item">
        <label class="toggle-label">
          <input type="checkbox" v-model="markerCategoryFilters[category]" class="toggle-input" />
          <span class="toggle-slider"></span>
          {{ formatLabel(category) }}
        </label>
      </div>

      <h2>Event Types</h2>
      <div v-for="(enabled, type) in eventTypeFilters" :key="type" class="filter-item">
        <label class="toggle-label">
          <input type="checkbox" v-model="eventTypeFilters[type]" class="toggle-input" />
          <span class="toggle-slider"></span>
          {{ formatLabel(type) }}
        </label>
      </div>
    </aside>

    <main class="map-area">
      <div v-if="loading" class="loading">Loading map...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <TheMap v-else :markers="filteredMarkers" :events="filteredEvents" />
    </main>
  </div>
</template>

<style scoped>
.map-wrapper {
  display: grid;
  grid-template-columns: auto 1fr; /* Sidebar auto width, Map fills remaining space */
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 1rem;
  padding-right: 1rem;
}

.sidebar {
  width: auto; /* Allow the sidebar to adjust based on content */
  min-width: 200px; /* Minimum width for the sidebar */
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  flex-shrink: 0;
  max-width: 100%;
  overflow-y: auto;
  max-height: 80vh; /* Set a maximum height for the sidebar */
}


.map-area {
  width: 100%;
  height: 100%;
  position: relative;
}

h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  margin-top: 1rem;
}

.filter-item {
  margin-bottom: 1rem;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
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

.loading,
.error {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.2rem;
  text-align: center;
}

.error {
  color: red;
  padding: 20px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 10px;
}
</style>
