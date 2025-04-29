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
      <div v-for="(enabled, category) in markerCategoryFilters" :key="category" class="filter-item" v-if="menuSelection.markers">
        <label class="toggle-label">
          <input type="checkbox" v-model="markerCategoryFilters[category]" class="toggle-input" />
          <span class="toggle-slider"></span>
          {{ formatLabel(category) }}
        </label>
      </div>

      <!-- Faretilstander -->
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
</template>

<script setup lang="ts">
defineProps<{
  menuSelection: { markers: boolean; events: boolean };
  markerCategoryFilters: Record<string, boolean>;
  eventTypeFilters: Record<string, boolean>;
}>();

const formatLabel = (label: string) => {
  return label
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/^\w/, char => char.toUpperCase())
    .replace(/\s\w/g, match => match.toUpperCase());
};
</script>

<style scoped>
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
