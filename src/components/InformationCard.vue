<script setup lang="ts">

import { defineProps, defineComponent } from 'vue';

defineProps<{
  title: string;
  description: string;
  link: string;
  component?: any;
}>();

</script>

<template>
  <router-link :to="link" class="card-container">
    <p class="card-title">{{ title }}</p>
    <p class="card-description">{{ description }}</p>
    <div v-if ="component" class="card-component">
      <component :is="component" />
    </div>
  </router-link>
</template>

<style scoped>
.card-container {
  display: flex;
  width: 20rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  margin: 1rem;
  border-radius: 12px;
  border: 2px solid var(--color-border);
  background-color: var(--color-background-soft);
  color: var(--color-text);
  transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.1s ease;
  cursor: pointer;
  box-shadow: 0 2px 4px var(--color-background-soft);
}

.card-container:hover {
  background-color: var(--color-background-mute);
  border-color: var(--color-border-hover);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.card-container:active {
  transform: scale(0.98);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
}

.card-title {
  font-weight: bold;
  color: var(--color-orange);
}
.card-description {
  color: var(--color-blue);
  text-align: center;
}
</style>
