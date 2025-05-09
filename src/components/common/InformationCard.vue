<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { defineProps } from 'vue';
import { SquareArrowRight } from 'lucide-vue-next';


defineProps<{
  title: string;
  description: string;
  link?: string;
  danger?: boolean;
  readMore?: boolean;
}>();

</script>

<template>
  <RouterLink v-if="link" :to="link" :class="['card-container', { danger }]" :aria-label="`Navigate to ${title}`">
    <p class="card-title">{{ title }}</p>
    <p class="card-description">{{ description }}</p>
    <div v-if="readMore" class="read-more"><p class="card-title">Les mer</P> <SquareArrowRight/></div>
  </RouterLink>

  <div v-else :class="['card-container', { danger }]" @click="$emit('click')" :aria-label="`${title}`"
       tabindex="0" @keydown.enter="$emit('click')" @keydown.space.prevent="$emit('click')">
    <p class="card-title">{{ title }}</p>
    <p class="card-description">{{ description }}</p>
  </div>
</template>

<style scoped>

.read-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.card-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;
  max-width: 20rem;
  max-height: 10rem;
  flex: 1 1 min(20rem, 100%);

  padding: 1.5rem;
  gap: 0.5rem;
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
  justify-items: center;
}

.card-component {
  margin-top: 1rem;
  width: 100%;
}

.card-description {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  text-align: center;
}

</style>
