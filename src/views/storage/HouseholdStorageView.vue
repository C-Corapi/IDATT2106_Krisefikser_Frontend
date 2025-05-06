<script setup lang="ts">
import Storage from '@/components/storage/Storage.vue'
import { ref, onMounted } from 'vue'
import { isHouseholdOwner } from '@/api/apiHousehold.ts'

const isOwner = ref(false) // Replace with actual admin check

onMounted(async () => {
  isOwner.value = await isHouseholdOwner();
})
</script>

<template>
  <main>
    <Storage :is-owner="isOwner" />
  </main>
</template>

<style scoped>

</style>
