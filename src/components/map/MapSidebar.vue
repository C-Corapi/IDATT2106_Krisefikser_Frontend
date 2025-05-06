<script setup lang="ts">
defineProps<{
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

// const getIcon()
</script>

<template>
  <aside class="sidebar">
    <!-- Buttons for toggling visibility of filter sections -->
    <div class="sidebar-nav">
      <button @click="$emit('toggle-section', 'markers')" :class="{ active: menuSelection.markers }" class="sidebar-btn">Nøkkelsteder</button>
      <button @click="$emit('toggle-section', 'events')" :class="{ active: menuSelection.events }" class="sidebar-btn">Faretilstander</button>
    </div>

    <div class="sidebar-toggle">
      <!-- Nøkkelsteder -->
      <h2 v-if="menuSelection.markers">Nøkkelsteder</h2>
      <div v-for="(enabled, category) in markerCategoryFilters" :key="category" class="list" v-if="menuSelection.markers">
        <label class="toggle-label">
          <input type="checkbox" v-model="markerCategoryFilters[category]" class="toggle-input" />
          <span class="toggle-slider"></span>
          {{ formatLabel(category) }}
        </label>
      </div>

      <!-- Faretilstander -->
      <h2 v-if="menuSelection.events">Faretilstander</h2>
      <label class="toggle-label big">
        <input type="checkbox" v-model="eventCategoryFilters['all']" class="toggle-input" />
        <span class="toggle-slider"></span>
        Alle
      </label>
      <div v-for="(enabled, eventCategory) in eventCategoryFilters" :key="eventCategory" class="list" v-if="menuSelection.events">
        <label class="toggle-label">
          <input type="checkbox" v-model="eventCategoryFilters[eventCategory]" class="toggle-input" />
          <span class="toggle-slider"></span>
          {{ formatLabel(eventCategory) }}
        </label>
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

h2 {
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
</style>
