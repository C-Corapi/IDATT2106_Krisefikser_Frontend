<script setup lang="ts">
import GroupCard from '@/components/household_and_groups/GroupCard.vue'
import type { GroupDto } from '@/types/dto/GroupDto.ts'
import { getCurrentGroups } from '@/api/emergencyGroup'
import { onMounted } from 'vue'
import { ref } from 'vue'

const groups = ref<GroupDto[]>([]);

onMounted(async () => {
  console.log('Fetching initial data...');
  try {
    groups.value = await getCurrentGroups();
  } catch (error) {
    console.error('Error fetching groups:', error);
  }
})
</script>

<template>
  <GroupCard
    :title="'Beredskapsgrupper'"
    :groups="groups" />
</template>

<style scoped>

</style>
