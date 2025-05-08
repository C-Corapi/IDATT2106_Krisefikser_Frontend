<script setup lang="ts">

import { ref, defineProps } from 'vue';
import { EMOJI_MAP } from '@/util/useMapIcons';

const props = defineProps<{
  menuSelection: { markers: boolean; events: boolean };
  markerCategoryFilters: Record<string, boolean>;
  eventCategoryFilters: Record<string, boolean>;
}>();

const formatLabel = (label: string) => {
  return label
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/^\w/, char => char.toUpperCase())
    .replace(/\s\w/g, match => match.toUpperCase());
};

// Local state to control visibility of filters
const showMarkers = ref(true);
const showEvents = ref(true);
const markerCategoryFilters = ref(props.markerCategoryFilters);
const eventCategoryFilters = ref(props.eventCategoryFilters);

// Methods to toggle visibility and deselect all
const toggleAllMarkers = () => {
  for (const category in markerCategoryFilters.value) {
    markerCategoryFilters.value[category] = showMarkers.value;
  }
};

const toggleAllEvents = () => {
  for (const eventCategory in eventCategoryFilters.value) {
    eventCategoryFilters.value[eventCategory] = showEvents.value;
  }
};


const getEmoji = (category: string): string => {
  return EMOJI_MAP[category as keyof typeof EMOJI_MAP] || '';
};


</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-toggle">
      <!-- MARKERS -->
      <div class="header-row">
        <h2>Nøkkelsteder</h2>
        <label class="toggle-label">
          <span id="desc-markers" class="visually-hidden">Se alle nøkkelsteder</span>
          <input
            type="checkbox"
            v-model="showMarkers"
            class="toggle-input"
            @change="toggleAllMarkers"
            role="switch"
            tabindex="0"
            :aria-describedby="'desc-markers'"
          />
          <span class="toggle-slider" tabindex="0"></span>
        </label>
      </div>

      <div
        v-for="(enabled, category) in markerCategoryFilters"
        :key="category"
        class="list"
        v-if="menuSelection.markers"
      >
        <label class="toggle-label">
          <span
            class="visually-hidden"
            :id="`desc-marker-${category}`"
          >Se alle {{ formatLabel(category) }}</span>

          <input
            type="checkbox"
            v-model="markerCategoryFilters[category]"
            class="toggle-input"
            role="switch"
            tabindex="0"
            :aria-describedby="`desc-marker-${category}`"
          />
          <span class="toggle-slider"></span>
          <span>{{ getEmoji(category) }}</span>
          <span>{{ formatLabel(category) }}</span>
        </label>
      </div>

      <!-- EVENTS -->
      <div class="header-row">
        <h2>Faretilstander</h2>
        <label class="toggle-label">
          <span id="desc-events" class="visually-hidden">Se alle faretilstander</span>
          <input
            type="checkbox"
            v-model="showEvents"
            class="toggle-input"
            @change="toggleAllEvents"
            role="switch"
            tabindex="0"
            :aria-describedby="'desc-events'"
          />
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div
        v-for="(enabled, eventCategory) in eventCategoryFilters"
        :key="eventCategory"
        class="list"
        v-if="menuSelection.events"
      >
        <label class="toggle-label">
          <span
            class="visually-hidden"
            :id="`desc-events-${eventCategory}`"
          >Se alle {{ formatLabel(eventCategory) }}</span>

          <input
            type="checkbox"
            v-model="eventCategoryFilters[eventCategory]"
            class="toggle-input"
            role="switch"
            tabindex="0"
            :aria-describedby="`desc-events-${eventCategory}`"
          />
          <span class="toggle-slider"></span>
          <span>{{ getEmoji(eventCategory) }}</span>
          <span>{{ formatLabel(eventCategory) }}</span>
        </label>
      </div>
    </div>
  </aside>
</template>



<style scoped>
.sidebar {
  flex: 0 1 250px;
  min-width: 150px;
  max-width: 400px;
  width: auto;
  max-height: 80vh;

  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;

  display: flex;
  flex-direction: column;
  flex: 0 1 350px;
  border-right: 1px solid #ccc;
  padding: 1rem;
  overflow-wrap: break-word;
  word-break: break-word;
}

.sidebar-nav {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  max-width: 100%;
  border-bottom: 1px solid #ccc;
  padding-right: 0;
  padding-left: 0;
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
}

.sidebar-toggle {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

.sidebar-btn.active {
  background-color: var(--color-blue);
  color: white;
}

.sidebar-btn.inactive {
  background-color: #ccc; /* Gray background when inactive */
  color: #666;
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

h2 {
  margin-bottom: 0rem;
  margin-top: 0rem;
  font-size: 1.5rem;
}

.list {
  margin-bottom: 0.5rem;
}

.toggle-label big {
  font-size: 2rem;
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

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (min-width: 769px) {
  /* Force the sidebar back on */
  .sidebar {
    display: block !important;
  }
}

@media (max-width: 768px) {
  .sidebar {
    order: -1;
    width: 100% !important;
    max-width: none !important;
    border-right: none;
    border-bottom: 1px solid #ccc;
  }
}

</style>
