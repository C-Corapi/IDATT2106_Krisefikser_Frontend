<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import TheMap from '../components/TheMap.vue';
import { getAllMarkers, getMarkerByHousehold } from '../api/apiMapMarker';
import type { MarkerCategory } from '../api/apiMapMarker';
import { isAuthenticated } from '../api/authentication';

interface Marker {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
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

// Sample event fetching logic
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

// Visibility controls for sidebar filters
const menuSelection = ref({
  markers: true,  // Controls visibility of marker filters
  events: true,   // Controls visibility of event filters
});

// Filter categories and event types (now as strings)
const markerCategoryFilters = ref<Record<string, boolean>>({
  HJEM: true,
  MØTESTED: true,
  SYKEHUS: true,
  TILFLUKTSROM: true,
  BRANNSTASJON: true,
  HJERTESTARTER: true,
  DRIVSTOFF: true,
  VANNSTASJON: true,
  MAT: true,
  INFORMASJON: true,
  UTSTYRSENTRAL: true,
  POLITISTASJON: true,
});

const eventTypeFilters = ref({
  OVERSVØMMELSE: true,
  JORDSKJELV: true,
  BRANN: true,
  ATOMUHELL: true,
});

// Sidebar filter for markers
const filteredMarkers = computed(() =>
  markers.value.filter(marker => markerCategoryFilters.value[marker.category])
);

// Sidebar filter for events
const filteredEvents = computed(() =>
  events.value.filter(event => eventTypeFilters.value[event.eventType])
);

const formatLabel = (label: string) => {
  return label
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/^\w/, char => char.toUpperCase())
    .replace(/\s\w/g, match => match.toUpperCase());
};

onMounted(async () => {
  try {
    loading.value = true;
    const [fetchedMarkers, fetchedEvents, fetchedHousehold] = await Promise.all([
      getAllMarkers(),  // Fetch markers from the backend
      fetchEvents(),     // Fetch events using the mock function
      getMarkerByHousehold(),  // Fetch markers by household from the backend
    ]);

    markers.value = [...fetchedMarkers, fetchedHousehold];  // Combine markers from API and household into the ref
    events.value = fetchedEvents;    // Assign fetched events to ref

  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

onMounted(async () => {
  try {
    loading.value = true;

    // Fetch markers and events in parallel (both are arrays)
    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      getAllMarkers(),
      fetchEvents(),
    ]);

    // Household marker is separate
    let fetchedHousehold: Marker | null = null;

    if (isAuthenticated.value) {
      fetchedHousehold = await getMarkerByHousehold();
    }

    markers.value = [
      ...fetchedMarkers,
      ...(fetchedHousehold ? [fetchedHousehold] : []),
    ];
    events.value = fetchedEvents;

  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

</script>

<template>
  <div class="container">
    <aside class="sidebar">
      <!-- Buttons for toggling visibility of filter sections -->
      <div class="sidebar-nav">
        <button @click="menuSelection.markers = !menuSelection.markers" :class="{ active: menuSelection.markers }" class="sidebar-btn">Nøkkelsteder</button>
        <button @click="menuSelection.events = !menuSelection.events" :class="{ active: menuSelection.events }" class="sidebar-btn">Faretilstander</button>
      </div>

      <div class="sidebar-toggle">
        <!-- Nøkkelsteder section -->
        <h2 v-if="menuSelection.markers">Nøkkelsteder</h2>
        <div v-for="(enabled, category) in markerCategoryFilters" :key="category" class="filter-item" v-if="menuSelection.markers">
          <label class="toggle-label">
            <input type="checkbox" v-model="markerCategoryFilters[category]" class="toggle-input" />
            <span class="toggle-slider"></span>
            {{ formatLabel(category) }}
          </label>
        </div>

        <!-- Faretilstander section -->
        <h2 v-if="menuSelection.events">Faretilstander</h2>
        <div v-for="(enabled, type) in eventTypeFilters" :key="type" class="filter-item" v-if="menuSelection.events">
          <label class="toggle-label">
            <input type="checkbox" v-model="eventTypeFilters[type]" class="toggle-input" />
            <span class="toggle-slider"></span>
            {{ formatLabel(type) }}
          </label>
        </div>
      </div>
    </aside>

    <main class="map-area">
      <div v-if="loading" class="loading">Loading map...</div>
      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
        <!-- The map is still rendered even if there's an error -->
      </div>
      <TheMap v-else :markers="filteredMarkers" :events="filteredEvents"  />
    </main>
  </div>
</template>


<style scoped>
.container {
  display: grid;
  grid-template-columns: auto 1fr; /* Sidebar auto width, Map fills remaining space */
  height: 80vh;;
  justify-content: center;
  align-items: center;
  padding-right: 1rem;
  padding-top: 1rem;
}

.sidebar {
  width: auto;
  min-width: 200px;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-right: #ccc;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  flex-shrink: 0;
  max-width: 100%;
  overflow-y: auto;
  max-height: 80vh;
}

.sidebar-nav {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ccc;
}

.sidebar-btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 4px;
  font-size: 0.9rem;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.sidebar-toggle {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

.sidebar-btn.active {
  background-color: #4caf50; /* Green background when active */
  color: white;
}

.sidebar-btn.inactive {
  background-color: #ccc; /* Gray background when inactive */
  color: #666;
}

h2 {
  font-size: 1.5rem;
}

.filter-item {
  margin-bottom: 0.5rem;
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
</style>
