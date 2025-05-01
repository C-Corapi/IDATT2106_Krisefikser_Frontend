<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import TheMap from '../components/map/TheMap.vue';
import Sidebar from '../components/map/MapSidebar.vue';
import AdminSidebar from '../components/map/MapSidebarAdmin.vue';
import AdminItem from '../components/map/MapItemAdmin.vue';
import { getAllMarkers, getMarkerByHousehold, getMeetingPointMarkerByHousehold } from '../api/apiMapMarker';
import type { MarkerCategory } from '../api/apiMapMarker';
import { isAuthenticated } from '@/api/authentication';
import type { MarkerDisplayDTO as Marker } from '@/types/dto/MarkerDto';
import type { EventDTO as Event, EventTypes } from '@/types/dto/EventDTO';
import { EVENT_TYPES } from '@/types/dto/EventDTO';
import { MARKER_CATEGORIES } from '@/types/dto/MarkerDto';

// Sample event fetching logic
const fetchEvents = async (): Promise<Event[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { eventId: 101, eventType: 'ATOMUHELL', description: 'Nuclear spill event', latitude: 63.431, longitude: 10.4, radius: 200, crisisLevel: 'HIGH', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 100000) },
        { eventId: 102, eventType: 'OVERSVØMMELSE', description: 'Severe flooding in Trondheim', latitude: 63.433, longitude: 10.36, radius: 500, crisisLevel: 'MEDIUM', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 200000) },
        { eventId: 103, eventType: 'BRANN', description: 'Forest fire near Trondheim', latitude: 63.434, longitude: 10.386, radius: 250, crisisLevel: 'CRITICAL', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 300000) },
        { eventId: 104, eventType: 'JORDSKJELV', description: 'Minor earthquake detected', latitude: 63.436, longitude: 10.37, radius: 200, crisisLevel: 'LOW', startTime: new Date(Date.now()), endTime: new Date(Date.now() + 400000) }
      ]);
    }, 500);
  });
};

const markers = ref<Marker[]>([]);
const events = ref<Event[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const selectedItem = ref<Marker | Event | null>(null);



// PUBLIC SIDEBAR
const menuSelection = ref({
  markers: true,
  events: true,
});

const markerCategoryFilters = ref<Record<MarkerCategory, boolean>>(
  Object.keys(MARKER_CATEGORIES).reduce((acc, key) => {
    acc[key as MarkerCategory] = true;
    return acc;
  }, {} as Record<MarkerCategory, boolean>)
);

const eventTypeFilters = ref<Record<EventTypes, boolean>>(
  Object.keys(EVENT_TYPES).reduce((acc, key) => {
    acc[key as EventTypes] = ['BRANN', 'OVERSVØMMELSE', 'JORDSKJELV', 'ATOMUHELL'].includes(key);
    return acc;
  }, {} as Record<EventTypes, boolean>)
);


const filteredMarkers = computed(() =>
  markers.value.filter(marker => markerCategoryFilters.value[marker.category])
);

const filteredEvents = computed(() =>
  events.value.filter(event => eventTypeFilters.value[event.eventType])
);



// ADMIN
const isAdmin = true; // Replace with actual admin check

// Method to update the selectedItem when TheMap emits select-item
const handleSelectedItemUpdate = (item: Marker | Event) => {
  selectedItem.value = item;
  console.log('Selected item updated in MapView:', selectedItem.value);
};

onMounted(async () => {
  try {
    loading.value = true;

    const [fetchedMarkers, fetchedEvents] = await Promise.all([
      getAllMarkers(),
      fetchEvents(),
    ]);

    let fetchedHousehold: Marker | null = null;
    let fetchedMeetingPoint: Marker | null = null;

    if (isAuthenticated.value) {
      fetchedHousehold = await getMarkerByHousehold();
      fetchedMeetingPoint = await getMeetingPointMarkerByHousehold();
    }

    markers.value = [
      ...fetchedMarkers,
      ...(fetchedHousehold ? [fetchedHousehold] : []),
      ...(fetchedMeetingPoint ? [fetchedMeetingPoint] : []),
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
  <div class="upper-page">
    <Sidebar
      :menuSelection="menuSelection"
      :markerCategoryFilters="markerCategoryFilters"
      :eventTypeFilters="eventTypeFilters"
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
  <div v-if="isAdmin" class="admin-title">
    <h1>Administrator</h1>
  </div>
  <div class="admin-page">
    <AdminSidebar
      v-if="isAdmin"
      :markers="markers"
      :events="events"
      :selectedItem="selectedItem"
    />
    <AdminItem
      v-if="isAdmin"
      :selectedItem="selectedItem"
    />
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

.admin-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0rem;
  padding-bottom: 0rem;
}
.admin-title::before,
.admin-title::after {
  content: "";
  flex: 1;
  height: 20px;
  border-top: 30px dotted var(--color-orange);
  background-color: transparent;
}

.admin-page {
  display: flex;
  width: 100%;
  height: 100%; /* Admin item takes the full height of the viewport */
  padding-right: 10rem;
}

.loading,
.error {
  font-size: 1.2rem;
  padding: 1rem;
}
</style>
