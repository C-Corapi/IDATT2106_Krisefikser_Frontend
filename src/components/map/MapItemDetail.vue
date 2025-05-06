<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import type { Marker } from '@/types/Marker';
import { MARKER_CATEGORIES } from '@/types/Marker';
import type { MarkerCategory } from '@/types/Marker';
import type { Event } from '@/types/Event';
import { CRISIS_LEVEL_LIST } from '@/components/map/useMapIcons';
import { X, Pencil } from 'lucide-vue-next';
import VueDatePicker from '@vuepic/vue-datepicker';
import { nb } from 'date-fns/locale';
import '@vuepic/vue-datepicker/dist/main.css';

const props = defineProps<{
  selectedItem: Marker | Event | null;
  isAdmin: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'edit', item: Marker | Event): void;
}>();

// Type guard to check if selectedItem is a Marker
function isMarker(item: Marker | Event | null): item is Marker {
  return (item as Marker).category !== undefined;
}

// Type guard to check if selectedItem is an Event
function isEvent(item: Marker | Event | null): item is Event {
  return (item as Event).crisisLevel !== undefined;
}

// Function to check if an item is active (used for crisis levels in events)
function isActive(level: string, selectedItem: Event | null): boolean {
  // Implement the logic to check if a level is active for a specific event
  if (!selectedItem) return false;

  // Example: You could have logic here that checks the selectedEvent's current level
  return selectedItem.crisisLevel === level;
}

function formatDateTime(value: string | number | Date): string {
  const date = new Date(value);

  const time = date.toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const dateString = date.toLocaleDateString('nb-NO', {
    weekday: 'long',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  });

  return `${dateString}, klokken ${time}`;
}

function handleEditClick(item: Marker | Event) {
  if (isMarker(item)) {
    console.log('MAPITEMDETAIL edit marker:', item);
    emit('edit', item);
  } else if (isEvent(item)) {
    emit('edit', item);
    console.log('MAPITEMDETAIL edit event:', item);
  }
}
</script>

<template>
  <div v-if="selectedItem" class="container" @click.self="emit('close')">
    <div class="content">
      <!-- TOP BUTTON ROW -->
      <button class="close-button" @click="emit('close')">
        <X :size="20" />
      </button>
      <button
        v-if="isAdmin"
        class="admin-btn edit"
        @click="() => selectedItem && handleEditClick(selectedItem)"
        >
        <Pencil :size="20"/>
      </button>

      <!-- MARKER -->
      <template v-if="isMarker(selectedItem)">

        <!-- MARKER TITLE -->
        <h2 class="content-title">{{ selectedItem.name }}</h2>

        <div class="content-details">

          <!-- MARKER DESCRIPTION -->
          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <p>{{ selectedItem.description }}</p>
          </div>

          <!-- MARKER CATEGORY -->
          <div class="group">
            <div class="group-title">Kategori</div>
            <p>{{ selectedItem.category }}</p>
          </div>

          <!-- MARKER COORDINATES -->
          <div class="group">
            <div class="group-title">Posisjon</div>
            <div class="group-coordinates">
              <p><strong>Lat:</strong> {{ selectedItem.latitude }}</p>
              <p><strong>Lon:</strong> {{ selectedItem.longitude }}</p>
            </div>
            <div class="group-title">Google Maps</div>
            <!--- Open in Google maps-->
            <a
              class="underline"
              :href="`https://www.google.com/maps?q=${selectedItem.latitude},${selectedItem.longitude}`"
              target="_blank"
              rel="noopener noreferrer"
            >
                Åpne posisjon i Google Maps
            </a>
          </div>
        </div>
      </template>

      <!-- EVENT -->
      <template v-else-if="isEvent(selectedItem)">

        <!-- EVENT TITLE -->
        <h2 class="content-title">{{ selectedItem.eventCategory }}</h2>

        <div class="content-details">

          <!-- EVENT CRISIS LEVEL -->
          <div class="crisis-levels">
            <div class="group-title">Krisenivå</div>
            <div class="crisis-level-list">
              <div
                v-for="{ level, color } in CRISIS_LEVEL_LIST"
                :key="level"
                class="crisis-level"
                :style="{ backgroundColor: color }"
                :class="{ 'active-crisis-level': isActive(level, selectedItem) }"
              >
                {{ level }}
              </div>
            </div>
          </div>

          <!-- EVENT DESCRIPTION -->
          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <p>{{ selectedItem.description }}</p>
          </div>

          <!-- EVENT TIME -->
          <div class="group">
            <div class="group-title">Tid</div>
            <p><strong>Startet:</strong> {{ formatDateTime(selectedItem.startTime) }}</p>
            <p><strong>Ferdig:</strong> {{ formatDateTime(selectedItem.endTime) }}</p>
          </div>

          <!-- EVENT COORDINATES & RADIUS-->
          <div class="group">
            <div class="group-title">Posisjon</div>
            <div class="group-coordinates">
              <p><strong>Lat:</strong> {{ selectedItem.latitude }}</p>
              <p><strong>Lon:</strong> {{ selectedItem.longitude }}</p>
            </div>
            <div class="group-title">Google Maps</div>
            <!--- Open in Google maps-->
            <a
              class="underline"
              :href="`https://www.google.com/maps?q=${selectedItem.latitude},${selectedItem.longitude}`"
              target="_blank"
              rel="noopener noreferrer"
            >
                Åpne posisjon i Google Maps
            </a>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.container {
  position: absolute;
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* IMPORTANT! Ensures container is above other elements */
  backdrop-filter: blur(2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  overflow-y: auto;
}

.content {
  position: relative;
  min-width: 300px;
  max-height: 90%;
  overflow-y: auto;
  padding: 1rem;
  border-radius: 10px;
  background: var(--color-heading);
  color: var(--color-header-text);
}

.content-title {
  font-size: 2.5rem;
  color: var(--color-header-text);
  padding-right: 3rem;
}

.content-details p {
  font-size: 17px;
}

.close-button {
  all: unset;
  position: absolute;
  top: 10px;
  right: 15px;
  background: var(--color-background);
  color: var(--color-text);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ffffff;
  margin-top: 0px;
}

.admin-btn {
  all: unset;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-orange);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.group {
  margin-top: 1.5rem;
}

.group-coordinates {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 20px;
  color: var(--color-header-text);
}

.group-title::before,
.group-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: var(--color-orange);
}

.admin-btn {
  display: flex;
  align-items: center;
  background-color: var(--color-danger);
  color: var(--color-danger-text);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  justify-content: center;
  margin-top: 0px;
}

.crisis-levels {
  margin-top: 1rem;
  width: 100%;
}

.crisis-level-list {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
}

.crisis-level {
  width: 100px;
  width: 100%;
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  color: var(--color-header-text);
  font-size: 15px;
  border-radius: 5px;
  text-align: center;
  transition: border 0.3s ease;
  border: 2px solid transparent;
}

.active-crisis-level {
  border: 2px dashed white;
  box-shadow: 0 0 20px white;
}

</style>

