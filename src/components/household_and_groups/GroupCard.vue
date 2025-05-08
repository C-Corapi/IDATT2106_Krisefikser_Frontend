<script setup lang="ts">
import type { GroupDto } from '@/types/dto/GroupDto.ts'


const props = defineProps({
  title: {
    type: String,
    default: 'Beredskapsgrupper',
    required: false,
  },
  groups: {
    type: Array as () => GroupDto[],
    default: () => [],
    required: false,
  },
})


</script>

<template>
  <div class="list-container">
    <h4 class="list-title">{{ title }}</h4>

    <div class="card-list">
      <div
        v-for="(group, index) in groups"
        :key="group.id ?? index"
        class="card-container"
      >
        <router-link class="card-info"
                     :to="{ name: 'group', params: { groupId: group.id } }">
          {{ group.name }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(0.5rem, 2vw, 1rem);
  width: 100%;
  max-width: 20rem;
  padding: 0;
  margin: 0;
  justify-items: center; /* center narrow cards */
  box-sizing: border-box;
}


.card-container {
  display: flex;
  width: 100%;
  max-width: 20rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 2vw, 1.5rem);
  margin: clamp(0.5rem, 2vw, 1rem);
  border-radius: 12px;
  border: 2px solid var(--color-border);
  background-color: var(--color-heading);
  transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.1s ease;
  cursor: pointer;
  box-shadow: 0 2px 4px var(--color-background-soft);
  box-sizing: border-box;
}

h4 {
  font-size: 1.5rem;
}

.card-container:active {
  transform: scale(0.98);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
}

.card-info {
  font-weight: bold;
  font-size: clamp(0.9rem, 4vw, 1rem);
  color: var(--color-header-text);
  text-align: center;
  overflow: hidden;
}


</style>
