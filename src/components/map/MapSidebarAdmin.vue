<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { iconComponents as mapIcons } from '../../composables/useMapIcons.ts';
import { Pencil } from 'lucide-vue-next';

// Define interfaces for Marker and Event (matching Map.vue and TheMap.vue)
interface Marker {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: keyof typeof mapIcons;
}

interface Event {
  eventId: number;
  description: string;
  eventType: keyof typeof mapIcons;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  startTime: number;
  endTime: number;
}

// Define props
const props = defineProps<{
  markers: Marker[];
  events: Event[];
}>();

// Define emits for edit actions
const emit = defineEmits<{
  (e: 'edit-marker', marker: Marker): void;
  (e: 'edit-event', event: Event): void;
  (e: 'create-marker'): void;
  (e: 'create-event'): void;
}>();

// Format label for display
const formatLabel = (label: string) => {
  return label
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/^\w/, (char) => char.toUpperCase())
    .replace(/\s\w/g, (match) => match.toUpperCase());
};
</script>

<template>
  <aside class="sidebar">
    <!-- TOP LEVEL BUTTONS -->
    <div class="sidebar-nav">
      <button @click="emit('create-marker')" class="sidebar-btn">Legg til nøkkelsted</button>
      <button @click="emit('create-event')" class="sidebar-btn">Legg til faretilstand</button>
    </div>

    <div class="sidebar-overview">
      <!-- LIST OF MARKERS -->
      <h2>Nøkkelsteder</h2>
      <div v-if="props.markers.length === 0" class="no-items">Ingen nøkkelsteder tilgjengelig</div>
      <div v-for="marker in props.markers" :key="'marker-' + marker.id" class="list">
        <div class="list-entry">
          <div class="left-group">
            <button class="edit-btn" @click="emit('edit-marker', marker)">
              <Pencil :size="20" />
            </button>
            <span>{{ marker.name || formatLabel(marker.category) }}</span>
          </div>
          <small class="type-label">{{ formatLabel(marker.category) }}</small>
        </div>
      </div>

      <!-- LIST OF EVENTS -->
      <h2>Faretilstander</h2>
      <div v-if="props.events.length === 0" class="no-items">Ingen faretilstander tilgjengelig</div>
      <div v-for="event in props.events" :key="'event-' + event.eventId" class="list">
        <div class="list-entry">
          <div class="left-group">
            <button class="edit-btn" @click="emit('edit-event', event)">
              <Pencil :size="20" />
            </button>
            <span>{{ event.description || formatLabel(event.eventType) }}</span>
          </div>
          <small class="type-label">{{ formatLabel(event.eventType) }}</small>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 80vh;
  height: 100%;
  overflow-y: auto;
  border-right: 1px solid #ccc;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.sidebar-nav {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  width: 100%;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ccc;
}

.sidebar-btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 0.2rem;
  font-size: 0.9rem;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
  background-color: #4caf50;
  color: white;
  margin-top: 0;
}

.sidebar-btn:hover {
  background-color: #45a049;
}

h2 {
  font-size: 1.5rem;
}

.list {
  width: 100%;
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #ccc;
}

.list-entry {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1px;
}

.left-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.edit-btn {
  margin-top: 0px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  padding: 0;
  font-size: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-heading);
  border: 1px solid #ffffff;
}

.left-group span {
  max-width: 150px; /* Prevent long descriptions from breaking layout */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.type-label {
  color: #666;
}

.no-items {
  color: #888;
  font-style: italic;
  margin-bottom: 0.5rem;
}
</style>
