<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { defineProps } from 'vue';

defineProps<{
  title: string;
  description: string;
  link?: string;
  danger?: boolean;
  component?: any;
}>();

</script>
<template>
  <RouterLink v-if="link" :to="link" class="card-link">
    <div :class="['card-container', { danger }]">
      <p class="card-title">{{ title }}</p>
      <p class="card-description">{{ description }}</p>
      <div v-if="component" class="card-component">
        <component :is="component" />
      </div>
    </div>
  </RouterLink>

  <div v-else :class="['card-container', { danger }]" @click="$emit('click')">
    <p class="card-title">{{ title }}</p>
    <p class="card-description">{{ description }}</p>
    <div v-if="component" class="card-component">
      <component :is="component" />
    </div>
  </div>
</template>

<style scoped>
.card-container {
  display: flex;
  width: 20rem;
  min-height: 10rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  margin: 1rem;
  border-radius: 12px;
  border: 2px solid var(--color-border);
  background-color: var(--color-heading);
  color: var(--color-header-text);
  transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.1s ease;
  cursor: pointer;
  box-shadow: 0 2px 4px var(--color-background-soft);
}

.card-container.danger {
  background-color: var(--color-danger); /* Use your red color variable */
  color: var(--color-danger-text); /* Use your red text color variable */
}

.card-container:active {
  transform: scale(0.98);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
}

.card-title {
  font-weight: bold;
  font-size: 1rem;
}

</style>
