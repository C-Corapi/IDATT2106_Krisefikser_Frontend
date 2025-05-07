<script setup lang="ts">
import GroupCard from '@/components/household_and_groups/GroupCard.vue'
import type { GroupDto } from '@/types/dto/GroupDto.ts'
import InformationCard from '@/components/common/InformationCard.vue';
import { getCurrentGroups } from '@/api/emergencyGroup'
import { onMounted } from 'vue'
import { ref } from 'vue'
import MiniMap from '@/components/household_and_groups/MiniMap.vue'
import type { MarkerDto } from '@/types/dto/MarkerDto.ts'
import { getCurrentUserHousehold } from '@/api/household.ts'

const address = ref<MarkerDto>(Object() as MarkerDto);
const meetingPoint = ref<MarkerDto>(Object() as MarkerDto);

const groups = ref<GroupDto[]>([]);
const isLoading = ref(true);

onMounted(async () => {
  console.log('Fetching initial data...');
  try {
    getCurrentUserHousehold()
      .then(async (householdResponse) => {
        isLoading.value = true;
        const household = householdResponse.data;

        address.value = household.location;
        console.log('household address: ', household.location);

        meetingPoint.value = household.meetingPoint;
        console.log('household meeting point: ', household.meetingPoint);
        isLoading.value = false;
      })

    groups.value = await getCurrentGroups();
  } catch (error) {
    console.error('Error fetching groups:', error);
  }
})
</script>

<template>
  <div class="page-wrapper">
    <h1>Beredskapsgrupper</h1>
    <div class="row">
      <GroupCard
        :title="'Grupper hussstanden din er medlem av'"
        :groups="groups" />
      <div class="column">
        <div class="map-area">
          <div v-if="isLoading" class="loading">Laster inn kart...</div>
          <MiniMap v-else :markers="[address, meetingPoint]" :center="[address.latitude, address.longitude]" :zoom="15" />
        </div>
        <InformationCard
          title="Flere beredskapsgrupper"
          description="Opprett eller bli med i et annet beredskapsgruppe"
          link="/house-groups"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  justify-content: center;
  text-align: center;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

.row {
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: center;
  gap: 2rem;
}

.column {
  display: flex;
  flex-direction: column;
}

.map-area {
  width: 100%;
  height: 100%;
  min-height: 15rem;
  min-width: 20rem;
  padding-left: 1rem;
  overflow: hidden;
  position: relative;
}
</style>
