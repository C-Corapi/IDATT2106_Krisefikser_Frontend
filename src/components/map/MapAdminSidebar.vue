<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { Pencil } from 'lucide-vue-next';
import type { Event } from '@/types/Event.ts';
import type { Marker } from '@/types/Marker';

// Define props
const props = defineProps<{
  markers: Marker[];
  events: Event[];
}>();

// Define emits for edit actions
const emit = defineEmits<{
  (e: 'edit', item: Marker | Event): void;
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
  <aside class="sidebar" aria-label="Liste over nøkkelsteder og faretilstander">
      <!-- LIST OF MARKERS -->
      <h2>Nøkkelsteder</h2>
      <div v-if="props.markers.length === 0" class="no-items">Ingen nøkkelsteder tilgjengelig</div>
      <div v-for="marker in props.markers" :key="'marker-' + marker.id" class="list">
        <div class="list-entry">
          <div class="left-group">
            <button class="admin-btn" @click="emit('edit', marker)" :aria-label="`Rediger ${marker.name || formatLabel(marker.category)}`">
              <Pencil :size="20" />
            </button>
            <span :id="`desc-marker-${marker.id}`">{{ marker.name || formatLabel(marker.category) }}</span>
          </div>
        </div>
      </div>

      <!-- LIST OF EVENTS -->
      <h2>Faretilstander</h2>
      <div v-if="props.events.length === 0" class="no-items">Ingen faretilstander tilgjengelig</div>
      <div v-for="event in props.events" :key="'event-' + event.id" class="list">
        <div class="list-entry">
          <div class="left-group">
            <button class="admin-btn" @click="emit('edit', event)"   :aria-label="`Rediger ${event.description || formatLabel(event.eventCategory)}`">
              <Pencil :size="20" />
            </button>
            <span :id="`desc-event-${event.id}`">{{ event.description || formatLabel(event.eventCategory) }}</span>
          </div>
        </div>
      </div>
  </aside>
</template>

<style scoped>
.sidebar {
  min-width: 200px;
  max-width: 400px;
  width: auto;
  max-height: 80vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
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
  border-bottom: 1px solid #ccc;
}

.list-entry {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

}

.left-group {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0.5rem 0;
}

.admin-btn {
  margin: 0;
  display: flex;
  align-items: center;
  background: var(--color-orange);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 18px;
  cursor: pointer;
  justify-content: center;
}

.left-group span {
  max-width: 200px; /* Prevent long descriptions from breaking layout */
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

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    max-width: 100%;
    padding: 0.5rem;
    border: none;
    order: 1;
  }


}
</style>
