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
  <div v-if="link" class="card-link" >
    <RouterLink :to="link" :class="['card-container', { danger }]" :aria-label="`Navigate to ${title}`">
      <p class="card-title">{{ title }}</p>
      <p class="card-description">{{ description }}</p>
      <div v-if="component" class="card-component">
        <component :is="component" />
      </div>
    </RouterLink>
    </div>


  <div v-else :class="['card-container', { danger }]" @click="$emit('click')" :aria-label="`${title}`"
       tabindex="0" @keydown.enter="$emit('click')" @keydown.space.prevent="$emit('click')">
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
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: auto;
  max-width: 20rem;
  min-height: 10rem;
  flex: 1 1 min(20rem, 100%);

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
  background-color: var(--color-danger);
  color: var(--color-danger-contrast);
  border: 1px solid var(--color-heading);
  border-radius: 10px;
}


.card-title {
  font-weight: bold;
  font-size: 1rem;
  text-align: center;
}

.card-component {
  margin-top: 1rem;
  width: 100%;
}
.card-link {
  display: block;
}

.card-description {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  text-align: center;
}

</style>
