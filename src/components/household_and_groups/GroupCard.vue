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
    <ul class="entry-list">
      <h2 v-if="groups.length > 0 && !isEditable" class="underline">{{ listTitle }}</h2>
      <li
        v-for="(group, index) in groups"
        :key="group.id ?? index"
        class="entry">
        <router-link class="entry-title"
                     :to="{ name: 'group', params: { groupId: group.id } }">{{group.name}}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
