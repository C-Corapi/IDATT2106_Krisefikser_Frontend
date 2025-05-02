<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import TheMap from '../components/map/TheMap.vue';
import Sidebar from '../components/map/MapSidebar.vue';
import AdminSidebar from '../components/map/MapSidebarAdmin.vue';
import AdminHeader from '../components/map/MapAdminHeader.vue';
import AdminItem from '../components/map/MapItemAdmin.vue';
import { getAllMarkers, getMarkerByHousehold, getMeetingPointMarkerByHousehold } from '../api/apiMapMarker';
import type { MarkerCategory } from '../api/apiMapMarker';
import { isAuthenticated } from '@/api/authentication';
import { hasHousehold } from '@/api/apiHousehold';
import type { MarkerDisplayDTO as Marker } from '@/types/dto/MarkerDto';
import type { Event, EventCategories } from '@/types/Event';
import { EVENT_CATEGORIES } from '@/types/dto/EventDto';
import { MARKER_CATEGORIES } from '@/types/dto/MarkerDto';

// Sample event fetching logic
const fetchEvents = async (): Promise<Event[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 101, eventCategory: 'ATOMUHELL', description: 'Nuclear spill event', latitude: 63.431, longitude: 10.4, radius: 200, crisisLevel: 'HIGH', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 100000) },
        { id: 102, eventCategory: 'OVERSVØMMELSE', description: 'Severe flooding in Trondheim', latitude: 63.433, longitude: 10.36, radius: 500, crisisLevel: 'MEDIUM', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 200000) },
        { id: 103, eventCategory: 'BRANN', description: 'Forest fire near Trondheim', latitude: 63.434, longitude: 10.386, radius: 250, crisisLevel: 'CRITICAL', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 300000) },
        { id: 104, eventCategory: 'JORDSKJELV', description: 'Minor earthquake detected', latitude: 63.436, longitude: 10.37, radius: 200, crisisLevel: 'LOW', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 400000) }
      ]);
    }, 500); // Simulated API delay
  });
};

const markers = ref<Marker[]>([]);
const events = ref<Event[]>([]);  //TODO: Import events array from apiMapEvents instead, that array is automatically updated
const loading = ref(false);
const error = ref<string | null>(null);
const selectedItem = ref<Marker | Event | null>(null);

// Item selection from TheMap component
const handleSelectedItemUpdate = (item: Marker | Event) => {
  selectedItem.value = item; // Update selected item
  console.log('Selected item updated in MapView:', selectedItem.value);
};

// =============================
// SIDEBAR FILTERING
// =============================

const menuSelection = ref({
  markers: true, // Show markers in the sidebar
  events: true,  // Show events in the sidebar
});

const markerCategoryFilters = ref<Record<MarkerCategory, boolean>>(
  Object.keys(MARKER_CATEGORIES).reduce((acc, key) => {
    acc[key as MarkerCategory] = true; // By default, show all marker categories
    return acc;
  }, {} as Record<MarkerCategory, boolean>)
);

const eventCategoryFilters = ref<Record<EventCategories, boolean>>(
  Object.keys(EVENT_CATEGORIES).reduce((acc, key) => {
    // Default filter state: show these event types
    acc[key as EventCategories] = ['BRANN', 'OVERSVØMMELSE', 'JORDSKJELV', 'ATOMUHELL'].includes(key);
    return acc;
  }, {} as Record<EventCategories, boolean>)
);

// Filters markers based on selected categories (using markerCategoryFilters)
const filteredMarkers = computed(() =>
  markers.value.filter(marker => markerCategoryFilters.value[marker.category])
);

// Filters events based on selected event types (using eventTypeFilters)
const filteredEvents = computed(() =>
  events.value.filter(event => eventCategoryFilters.value[event.eventCategory])
);

// =============================
// ADMIN
// =============================

const isAdmin = true; // REPLACE WITH ACTUAL AUTHENTICATION CHECK
const createMarker = ref(false); // Flag to show marker creation modal
const createEvent = ref(false); // Flag to show event creation modal

// Event handlers for editing
function handleEditMarker(marker: Marker) {
  selectedItem.value = marker;
}
function handleEditEvent(event: Event) {
  selectedItem.value = event;
}

// Event handlers for adding new items
function handleAddMarker() {
  console.log("Add MARKER button clicked");
  selectedItem.value = null;
  createEvent.value = false;
  createMarker.value = true; // Show marker creation
}

function handleAddEvent() {
  console.log("Add EVENT button clicked");
  selectedItem.value = null;
  createMarker.value = false;
  createEvent.value = true; // Show event creation
}

onMounted(async () => {
  try {
    loading.value = true; // Set loading state to true while data is being fetched

    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      getAllMarkers(),
      fetchEvents(),
    ]);

    let fetchedHousehold: Marker | null = null;
    let fetchedMeetingPoint: Marker | null = null;

    // If the user is authenticated, fetch household-specific and meeting point markers
    if (isAuthenticated.value) {
      fetchedHousehold = await getMarkerByHousehold(); // Fetch user's household marker
      fetchedMeetingPoint = await getMeetingPointMarkerByHousehold(); // Fetch meeting point marker
    }

    // Combine general markers, household and meeting point markers into one list
    markers.value = [
      ...fetchedMarkers,
      ...(fetchedHousehold ? [fetchedHousehold] : []),
      ...(fetchedMeetingPoint ? [fetchedMeetingPoint] : []),
    ];

    // Assign fetched events to the events list
    events.value = fetchedEvents;
  } catch (err: any) {
    error.value = err.message; // Store any errors that occur during data fetch
  } finally {
    loading.value = false; // Set loading state to false after fetch is complete
  }
});
</script>

<template>
  <div class="upper-page">
    <Sidebar
      :menuSelection="menuSelection"
      :markerCategoryFilters="markerCategoryFilters"
      :eventTypeFilters="eventCategoryFilters"
      @toggle-section="(section: keyof typeof menuSelection) => menuSelection[section] = !menuSelection[section]"
    />

    <main class="map-area">
      <div v-if="loading" class="loading">Loading map...</div>
      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
      </div>
      <TheMap
        v-else
        :markers="filteredMarkers"
        :events="filteredEvents"
        :is-admin="isAdmin"
        @update:selectedItem="handleSelectedItemUpdate"
        />
    </main>
  </div>
  <!-- ADMIN AREA -->
  <div v-if="isAdmin" class="admin-area">
    <AdminHeader
      @create-marker="handleAddMarker"
      @create-event="handleAddEvent"
    />
    <div class="admin-page">
      <AdminSidebar
        :markers="markers"
        :events="events"
        :selectedItem="selectedItem"
        @edit-marker="handleEditMarker"
        @edit-event="handleEditEvent"
      />
      <AdminItem
        :selectedItem="selectedItem"
        :createMarker="createMarker"
        :createEvent="createEvent"
      />
    </div>
  </div>
</template>

<style scoped>
.upper-page {
  display: grid;
  grid-template-columns: auto 1fr;
  height: 70vh;
  justify-content: center;
  align-items: center;
  padding-top: 1rem;
}

.map-area {
  width: 100%;
  height: 100%;
  padding-left: 1rem;
  padding-right: 10rem;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.admin-area {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%; /* Admin area takes the full height of the viewport */
  padding-top: 1rem;
  border-top: 1px solid #ccc;
}

.admin-page {
  display: flex;
  width: 100%;
  height: 100%; /* Admin item takes the full height of the viewport */
  padding-top: 1rem;
  gap: 1rem;
}

.loading,
.error {
  font-size: 1.2rem;
  padding: 1rem;
}
</style>
