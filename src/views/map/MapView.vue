<script setup lang="ts">
import { ref, onMounted, computed, watch, nextTick } from 'vue';
import TheMap from '@/components/map/TheMap.vue';
import Sidebar from '@/components/map/MapSidebar.vue';
import AdminSidebar from '@/components/map/MapAdminSidebar.vue';
import AdminHeader from '@/components/map/MapAdminHeader.vue';
import AdminItem from '@/components/map/MapAdminItem.vue';

import { locations } from '@/api/householdLocations';

import { getAllMarkers, getMarkerByHousehold, getMeetingPointMarkerByHousehold } from '@/api/mapMarker';
import type { MarkerCategory } from '@/types/Marker';
import type { Marker } from '@/types/Marker';
import '@/api/mapEvent';
import { createPublicPositionMarker } from '@/types/Marker';

import type { Event } from '@/types/Event';
import type { EventCategories } from '@/types/Event';
import { events } from '@/api/mapEvent';
import { EVENT_CATEGORIES } from '@/types/Event';
import { MARKER_CATEGORIES } from '@/types/Marker';
import { isAdmin, isAuthenticated, isTokenValid } from '@/services/jwtService';
import userService from '@/services/userService';
import locationService from '@/services/locationService.ts'
import MapItemDetail from '@/components/map/MapItemDetail.vue';

const loading = ref(false);
const error = ref<string | null>(null);
const selectedItem = ref<Marker | Event | null>(null);
const mapCenterCoordinates = ref<[number, number] | null>(null);
const notLoggedInMarker = ref<Marker | null>(null);
const showSidebar = ref(true);
const showAdminSidebar = ref(true);

const markers = ref<Marker[]>([]); // Ensure this is used or remove if unnecessary
const refEvents = events;

watch(
  () => events.value,
  (newEvents) => {
    refEvents.value = newEvents;
  },
  { immediate: true }
);


// Item selection from TheMap component
const handleSelectedItemUpdate = (item: Marker | Event) => {
  selectedItem.value = null;
  selectedItem.value = item; // Update selected item
  console.log('isEditing', refreshItemToEdit.value);
  console.log('handleSelectedItemUpdate:', item);
};

// =============================
// NOT LOGGED IN USER LOCATION
// =============================

const getUserLocation = async () => {
  console.log('Fetching user location...');
  const coordinates = await locationService.getCurrentCoordinates();
  if (coordinates) {
    const [latitude, longitude] = coordinates;
    const marker = createPublicPositionMarker();
    marker.latitude = latitude;
    marker.longitude = longitude;
    markers.value.push(marker);
    console.log('User location:', coordinates);

    // Set the map center to the user's location
    mapCenterCoordinates.value = [latitude, longitude];
  } else {
    console.log('Failed to get user location');
  }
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
    // Default filter state: show all event types
    acc[key as EventCategories] = true;
    return acc;
  }, {} as Record<EventCategories, boolean>)
);

// MAP filter markers based on selected categories (using markerCategoryFilters)
const filteredMarkers = computed(() =>
  markers.value.filter(marker => markerCategoryFilters.value[marker.category])
);

// MAP filter events based on selected event types (using eventTypeFilters)
const filteredEvents = computed(() =>
  refEvents.value.filter(event => eventCategoryFilters.value[event.eventCategory])
);

// =============================
// ADMIN
// =============================

const createMarker = ref(false); // Flag to show marker creation modal
const createEvent = ref(false); // Flag to show event creation modal
const refreshItemToEdit = ref(false); // Flag to refresh the item being edited
const itemToEdit = ref<Marker | Event | null>(null); // Item to be edited

function handleEditClick() {
  refreshItemToEdit.value = true;
  itemToEdit.value = selectedItem.value;
  console.log('MAPVIEW isEditing:', refreshItemToEdit.value);
}

function handleEditFromSidebar(item: Marker | Event) {
  refreshItemToEdit.value = true;
  itemToEdit.value = item;
  console.log('MAPVIEW sideBar isEditing:', item);
}

// Event handlers for adding new items
function handleAddMarker() {
  selectedItem.value = null;
  createEvent.value = false;

  createMarker.value = false;
  nextTick(() => {
    createMarker.value = true;
  });
}

function handleAddEvent() {
  selectedItem.value = null;
  createMarker.value = false;

  createEvent.value = false;
  nextTick(() => {
    createEvent.value = true;
  });
}

function handleClose() {
  selectedItem.value = null; // Close the selected item
}

onMounted(async () => {
  try {
    loading.value = true; // Set loading state to true while data is being fetched

    const [fetchedMarkers] = await Promise.all([
      getAllMarkers(),
    ]);

    let fetchedHousehold: Marker | null = null;
    let fetchedMeetingPoint: Marker | null = null;

    // If the user is authenticated, fetch household-specific and meeting point markers
    console.log('isAuthenticated:', isAuthenticated.value);
    if (isAuthenticated.value && userService.isUserInhousehold()) {
      fetchedHousehold = await getMarkerByHousehold(); // Fetch user's household marker
      fetchedMeetingPoint = await getMeetingPointMarkerByHousehold(); // Fetch meeting point marker
    } else {
      getUserLocation(); // Get user's location if not authenticated
    }

    // Combine general markers, household and meeting point markers into one list
    markers.value = [
      ...fetchedMarkers,
      ...(fetchedHousehold ? [fetchedHousehold] : []),
      ...(fetchedMeetingPoint ? [fetchedMeetingPoint] : []),
      ...locations.value,
    ];

    // Assign fetched events to the events list
  } catch (err: any) {
    error.value = err.message; // Store any errors that occur during data fetch
  } finally {
    loading.value = false; // Set loading state to false after fetch is complete
  }
});

</script>

<template>
  <main>
    <div class="intro">
      <h1>Kart</h1>
    </div>
    <div class="mobile-toggle">
    <button @click="showSidebar = !showSidebar">
      {{ showSidebar ? 'Skjul filtre' : 'Vis filtre' }}
    </button>
  </div>
    <div class="upper-page">
      <Sidebar
        v-show="showSidebar"
        :menuSelection="menuSelection"
        :markerCategoryFilters="markerCategoryFilters"
        :eventCategoryFilters="eventCategoryFilters"
        @toggle-section="(section: keyof typeof menuSelection) => menuSelection[section] = !menuSelection[section]"
      />

      <div class="map-area">
        <div v-if="loading" class="loading">Loading map...</div>
        <div v-else-if="error" class="error">
          <p>{{ error }}</p>
        </div>
        <TheMap
          v-else
          :markers="filteredMarkers"
          :events="filteredEvents"
          :is-admin="isAdmin || false"
          :center="mapCenterCoordinates"
          @edit="handleEditClick()"
          @update:selectedItem="handleSelectedItemUpdate"
        />
        <div v-if="selectedItem != null" class="item-detail">
          <MapItemDetail
            :selectedItem="selectedItem"
            :isAdmin="isAdmin || false"
            @close="handleClose()"
            @edit="handleEditClick()"
          />
          </div>
      </div>
    </div>
  </main>
  <!-- ADMIN AREA -->
  <div v-if="isAdmin" class="admin-area">
    <section class="admin-area" aria-label="Admin header">
    <AdminHeader
      @create-marker="handleAddMarker"
      @create-event="handleAddEvent"
    />
    </section>
    <div class="mobile-admin-toggle">
      <button @click="showAdminSidebar = !showAdminSidebar">
        {{ showAdminSidebar ? 'Skjul adminmeny' : 'Vis adminmeny' }}
      </button>
    </div>
    <div class="admin-page">
      <AdminSidebar
        v-show="showAdminSidebar"
        class="admin-sidebar"
        :markers="markers"
        :events="refEvents"
        @edit="handleEditFromSidebar"
      />
      <section class="admin-content" aria-label="Admin detailed item view">
      <AdminItem
        :itemToEdit="itemToEdit"
        :refreshItemToEdit="refreshItemToEdit"
        :createMarker="createMarker"
        :createEvent="createEvent"
        @close="(handleClose)"
        @update:selectedItem="handleSelectedItemUpdate"
      />
      </section>
    </div>
  </div>
</template>

<style scoped>

main {
  width: 100%;
  height: 100%;
}
.upper-page {
  display: flex;
  height: 60vh;
  width: 100%;
  align-items: flex-start; /* Align items to the top */
  padding-top: 1rem;
  padding-right: 6rem;
  gap: 4rem;

}

.map-area {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.admin-area {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%; /* Admin area takes the full height of the viewport */
}

.admin-page {
  display: flex;
  width: 100%;
  height: 100%; /* Admin item takes the full height of the viewport */
}

.loading,
.error {
  font-size: 1.2rem;
  padding: 1rem;
}

.mobile-toggle{
  display: none;
}

.mobile-admin-toggle {
  display: none;
  justify-content: center;
  margin: 0.5rem 1rem;
}

.mobile-admin-toggle button {
  background: var(--color-orange);
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 8px;
}

.admin-content{
  margin: 1rem auto;
  max-width: 100%;
}
@media (min-width: 768px) {
  /* Always show the admin sidebar on desktop, even if v-show=false */
  .admin-sidebar {
    display: flex !important;
  }
}
@media (max-width: 768px) {
  .upper-page {
    flex-direction: column;
    gap: 1rem;
    padding-inline: 2rem;
  }
  .map-area {
    width: 100% !important;
    height: calc(70vh - 3rem); /* subtract height of toggle + gap as needed */
  }
  /* Show the toggle button */
  .mobile-toggle {
    display: flex;
    justify-content: center;
    margin: 0.5rem 1rem;
  }
  .admin-page {
    flex-direction: column;
    padding-inline: 1rem;
  }
  /* Show the toggle, hide the sidebar by default */
  .mobile-admin-toggle {
    display: flex;
  }
  /* sidebar appears/disappears above content */
  .admin-sidebar {
    order: 1;
    width: 100%;
    border-right: none;
    transition: max-width 0.3s ease, opacity 0.3s ease;
  }
  .admin-content {
    order: 2;
  }
}
@media (max-width: 480px) {
  .mobile-admin-toggle button {
    font-size: 0.85rem;
    padding: 0.4rem 0.8rem;
  }
  .admin-content {
    width: 100%;
  }
}
</style>
