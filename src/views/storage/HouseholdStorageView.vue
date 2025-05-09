<script setup lang="ts">
import Storage from '@/components/storage/Storage.vue'
import { ref, onMounted } from 'vue'
import { isHouseholdOwner } from '@/api/household'
import { getCurrentUserHousehold } from '@/api/household'

const isOwner = ref(false) // Replace with actual admin check
const householdName = ref('')
const isLoading = ref(false)

onMounted(async () => {
  isOwner.value = await isHouseholdOwner();
  getCurrentUserHousehold()
      .then(async (householdResponse) => {
        isLoading.value = true;
        const household = householdResponse.data;
        if (!household || householdResponse.status !== 200) {
          return;
        }
        else {
          householdName.value = household.name;
          console.log('household name: ', household.name);
        }
      })
      .catch((error) => {
        console.error('Error fetching household data:', error);
        if(error.response && error.response.status === 404) {
          console.log('household not found');
        }
      });
})
</script>

<template>
  <main>
    <div class="intro">
      <h1>Beredskapslager</h1>
      <h2>{{ householdName }}</h2>
    </div>
    <Storage :is-owner="isOwner" />
  </main>
</template>

<style scoped>

</style>
