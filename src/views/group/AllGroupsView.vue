<script setup lang="ts">
import GroupCard from '@/components/household_and_groups/GroupCard.vue'
import type { GroupDto } from '@/types/dto/GroupDto.ts'
import InformationCard from '@/components/common/InformationCard.vue';
import { getCurrentGroups } from '@/api/emergencyGroup'
import { onMounted } from 'vue'
import { ref } from 'vue'
import type { MarkerDto } from '@/types/dto/MarkerDto.ts'
import { getCurrentUserHousehold } from '@/api/household.ts'
import userService from '@/services/userService';
import { isAuthenticated } from '@/services/jwtService';
import router from '@/router';

const address = ref<MarkerDto>(Object() as MarkerDto);
const meetingPoint = ref<MarkerDto>(Object() as MarkerDto);

const groups = ref<GroupDto[]>([]);
const isLoading = ref(true);

onMounted(async () => {
  console.log('Fetching initial data...');
  if(isAuthenticated.value && userService.isUserInhousehold()){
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
      router.push('/create-group'); // Redirect to CreateHouseholdView
    } finally {
      isLoading.value = false;
    }
  } else {
    console.log('User is not authenticated or not in a household.');
    router.push('/create-household'); // Redirect to CreateHouseholdView
  }
})
</script>

<template>
  <main>
    <div class="intro"><h1>Beredskapsgrupper</h1></div>
    <div class="grid-container">
        <GroupCard
          :title="'Grupper husstanden din er medlem av'"
          :groups="groups" />

          <InformationCard
          title="Opprett eller bli med i ny beredskapsgruppe"
          description="Venter på godkjenning av forespørsel om å bli med i beredskapsgruppe"
          link="/create-group"
        />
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
