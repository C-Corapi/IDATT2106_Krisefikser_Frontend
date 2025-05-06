<script setup lang="ts">
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { isHouseholdOwner } from '@/api/household.ts'
import Storage from '@/components/storage/Storage.vue'

const route = useRoute()
const groupId = Number(route.params.groupId)
const isOwner = ref(false)

onMounted(async () => {
  isOwner.value = await isHouseholdOwner();
})

</script>

<template>
  <main>
    <Storage :is-owner="isOwner" :group-id="groupId" />
  </main>
</template>

<style scoped>

</style>
