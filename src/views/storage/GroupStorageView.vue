<script setup lang="ts" xmlns="http://www.w3.org/1999/html">
import { useRoute, useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { isHouseholdOwner } from '@/api/household.ts'
import Storage from '@/components/storage/Storage.vue'
import { fetchGroup } from '@/api/emergencyGroup.ts'
import type { GroupDto } from '@/types/dto/GroupDto.ts'

const route = useRoute()
const router = useRouter()
const groupId = Number(route.params.groupId)
const isOwner = ref(false)
const group = ref<GroupDto>()
const groupName = ref<string>('')

onMounted(async () => {
  isOwner.value = await isHouseholdOwner()
  group.value = await fetchGroup(groupId)
  groupName.value = group.value.name
})
</script>

<template>
  <main>
    <div class="intro">
      <h1>Beredskapslager</h1>
      <h2 class="list-title" id="group-name">{{ groupName }}</h2>
    </div>
    <Storage :is-owner="isOwner" :group-id="groupId" />
  </main>
</template>

<style scoped>
</style>
