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
        <router-link class="card-title"
                     :to="{ name: 'group', params: { groupId: group.id } }">
          {{ group.name }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-container {
  display: flex;
  width: 15rem;
  min-height: 5rem;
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

.card-container:active {
  transform: scale(0.98);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
}

.card-title {
  font-weight: bold;
  font-size: 1rem;
  color: var(--color-header-text);
}
</style>
