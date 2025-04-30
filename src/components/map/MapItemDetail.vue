<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import type { MarkerDto as Marker } from '@/types/dto/MarkerDto';
import type { EventDTO as Event } from '@/types/dto/EventDTO';
import { CRISIS_LEVEL_LIST } from '../../composables/useMapIcons.ts';

const props = defineProps<{
  selectedItem: Marker | Event | null;
  selectedType: 'marker' | 'event' | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

function isActiveLevel(level: string): boolean {
  return props.selectedType === 'event' && (props.selectedItem as Event)?.crisisLevel === level;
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


</script>

<template>
  <div v-if="selectedItem" class="container" @click.self="emit('close')">
    <div class="content">

      <!-- DETAILS FOR MARKER -->
      <template v-if="selectedType === 'marker'">
        <h2 class="content-title">{{ (selectedItem as Marker).name }}</h2>
        <div class="content-details">

          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <p>{{ (selectedItem as Marker).description }}</p>
          </div>

          <div class="group">
            <div class="group-title">Kategori</div>
            <p>{{ (selectedItem as Marker).category }}</p>
          </div>

          <div class="group">
            <div class="group-title">Posisjon</div>
            <p><strong>Latitude:</strong> {{ (selectedItem as Marker).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as Marker).longitude }}</p>
          </div>
        </div>
      </template>

      <!-- DETAILS FOR EVENT -->
      <template v-else-if="selectedType === 'event'">
        <h2 class="content-title">{{ (selectedItem as Event).eventType }}</h2>
        <div class="content-details">
          <div class="crisis-levels">
            <div class="crisis-level-list">
              <div
                v-for="{ level, color } in CRISIS_LEVEL_LIST"
                :key="level"
                class="crisis-level"
                :class="{ 'active-crisis-level': isActiveLevel(level) }"
                :style="{ backgroundColor: color }"
              >
                {{ level }}
              </div>
            </div>
          </div>

          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <p>{{ (selectedItem as Event).description }}</p>
          </div>

          <div class="group">
            <div class="group-title">Tid</div>
            <p><strong>Startet</strong> {{ formatDateTime((selectedItem as Event).startTime) }}</p>
            <p><strong>Ferdig</strong> {{ formatDateTime((selectedItem as Event).endTime) }}</p>
          </div>

          <div class="group">
            <div class="group-title">Posisjon</div>
            <p><strong>Radius:</strong> {{ (selectedItem as Event).radius }} km</p>
            <p><strong>Latitude:</strong> {{ (selectedItem as Event).latitude }}</p>
            <p><strong>Longitude:</strong> {{ (selectedItem as Event).longitude }}</p>
          </div>
        </div>
      </template>
      <button class="close-button" @click="emit('close')">✕</button>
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
  z-index: 1000; /* Ensures container is above other elements */
  backdrop-filter: blur(2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.content {
  position: relative;
  min-width: 300px;
  max-height: 80%;
  overflow-y: auto;
  padding: 1rem;
  border-radius: 10px;
  background: var(--color-heading);
  color: white;
}

.content-title {
  font-size: 2.5rem;
  color: white;
  padding-right: 2rem;
}

.content-details p {
  font-size: 17px;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--color-orange);
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  justify-content: center;
  align-items: center;
}

.group {
  margin-top: 1.5rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 20px;
  color: white;
}

.group-title::before,
.group-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: var(--color-orange);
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
  color: white;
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

