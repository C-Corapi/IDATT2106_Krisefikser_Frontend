<script setup lang="ts">
defineProps<{
  description: string;
}>();
</script>

<template>
  <div class="information-container">
    <p class="description">{{ description }}</p>
  </div>
</template>

<style scoped>
.description {
  color: var(--color-blue);
}
</style>
