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
  <main>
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
  </main>
</template>

<style scoped>
.page-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 1rem;
}

.row {
  display: flex;
  width: 100%;
  max-width: 1200px;
  gap: 0;
  justify-content: space-between;
}

.row > * {
  flex: 1 1 auto;
  min-width: 0;  /* ✦ allow content to wrap/shrink */
}

/* make sure any .card-container inside this page never overflows */
::v-deep(.card-container) {
  width: 100% !important;      /* fill the parent column */
  max-width: 100% !important;  /* never exceed its parent’s width */
  margin: 0 0 1rem 0 !important;/* only keep vertical spacing */
  box-sizing: border-box;      /* include padding in that 100% */
}

.column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  /* same flex as above */
  flex: 1 0 auto;
  min-width: 0;
}

.map-area {
  width: 100%;
  min-height: 15rem;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}
@media (max-width: 768px) {
  .row {
    flex-direction: column;
    gap: 1.5rem;
  }
  .map-area {
    min-height: 12rem;
  }
}
@media (max-width: 480px) {
  .page-wrapper {
    padding: 0.5rem;
  }
  .map-area {
    min-height: 10rem;
  }
}

</style>
