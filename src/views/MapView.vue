<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import TheMap from '../components/map/TheMap.vue';
import Sidebar from '../components/map/MapSidebar.vue';
import AdminSidebar from '../components/map/MapSidebarAdmin.vue';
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

// ADMIN SIDEBAR
const isAdmin = true; // Replace with actual admin check logic

// const adminSelection = // event or marker that has been clicked from the sidebar, or from the actual map.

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
  <div class="container">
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
      <TheMap v-else :markers="filteredMarkers" :events="filteredEvents" :is-admin="isAdmin" />
    </main>
    <AdminSidebar
      v-if="isAdmin"
      :markers="markers"
      :events="events"
    />
  </div>
</template>

<style scoped>
.container {
  display: grid;
  grid-template-columns: auto 1fr auto;
  height: 80vh;
  justify-content: center;
  align-items: center;
  padding-top: 1rem;
}

.map-area {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.loading,
.error {
  font-size: 1.2rem;
  padding: 1rem;
}
</style>
