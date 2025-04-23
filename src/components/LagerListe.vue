<script setup lang="ts" generic="T">
import { defineProps } from 'vue';

const props = defineProps<{
  items: T[];
  renderItem: (item: T) => string;
}>();
</script>

<template>
  <ul>
    <li v-for="(item, index) in items" :key="index">
      {{ renderItem(item) }}
    </li>
  </ul>
</template>
