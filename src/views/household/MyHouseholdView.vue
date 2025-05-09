<script setup lang="ts">
  import { onMounted, ref, computed } from 'vue'
  import type { UserDTO } from '@/types/dto/UserDTO.ts';
  import { getCurrentUserHousehold, getHouseholdMembers, getHouseholdUsers, leaveHousehold } from '@/api/household';
  import type { MemberDto } from '@/types/dto/MemberDto.ts';
  import AllUsersList from '@/components/household_and_groups/AllUsersList.vue';
  import StorageList from '@/components/storage/StorageList.vue';
  import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
  import { getAllItems } from '@/api/storage';
  import type { MarkerDto } from '@/types/dto/MarkerDto.ts';
  import MiniMap from '@/components/household_and_groups/MiniMap.vue';
  import InviteCodeCard from '@/components/household_and_groups/InviteCodeCard.vue';
  import InformationCard from '@/components/common/InformationCard.vue';
  import AlertModal from '@/components/common/AlertModal.vue';
  import router from '@/router';
  import GroupCard from '@/components/household_and_groups/GroupCard.vue'
  import type { GroupDto } from '@/types/dto/GroupDto.ts'
  import { getCurrentGroups } from '@/api/emergencyGroup'
  import { getUserId, isAuthenticated } from '@/services/jwtService';
import userService from '@/services/userService';


  const householdId = ref();
  const householdName = ref('');
  const inviteCode = ref('');
  const address = ref<MarkerDto>(Object() as MarkerDto);
  const meetingPoint = ref<MarkerDto>(Object() as MarkerDto);
  const ownerId = ref<number>(0);
  const isLoading = ref(true);
  const members = ref<MemberDto[]>([]);
  const users = ref<UserDTO[]>([]);
  const storageItems = ref<ItemThumbnail[]>([]);
  const groups = ref<GroupDto[]>([]);



  const showModal = ref(false);
  const alertTitle = ref('Vil du forlate husstand?');
  const alertDescription = ref('Dersom du forlater husstanden, vil du miste tilgang til alle lagrede data og funksjoner knyttet til husstanden.');
  const cancleButtonText = ref('Avbryt');
  const confirmButtonText = ref('Bekreft');
  const closeAlert = () => {
    showModal.value = false;
  };

  const isOwner = computed(() => {
    console.log('Current user ID:', getUserId());
    return ownerId.value === getUserId();
  });

  const handleConfirm = async () => {
    showModal.value = false;
    if(isOwner.value && users.value.length > 1) {
      router.push('/edit-household');
      return;
    }
    else {
      try {
        await leaveHousehold();
        console.log('User has left the household');
        router.push('/create-household'); // Redirect to CreateHouseholdView
        // Optionally, redirect or show a success message
      } catch (error) {
        console.error('Error leaving household:', error);
      }
    }
  };

  const handleLeaveHousehold = async () => {
      if(isOwner.value && users.value.length > 1) {
        alertTitle.value = 'Du kan ikke forlate husstand';
        alertDescription.value = 'Du er administrator av husstanden. Før du kan forlate husstanden må du overføre eierskap til en annen bruker. Dette gjøres i husstandens administrasjonsside.';
        confirmButtonText.value = 'Gå til administrasjonsside';
      }
      showModal.value = true;
  };

  onMounted(() => {
    // Fetch initial data if needed
    // For example, you can fetch existing household data here
    console.log('Fetching initial data...');
    if(isAuthenticated.value && userService.isUserInhousehold()){
      getCurrentUserHousehold()
        .then(async (householdResponse) => {
          isLoading.value = true;
          const household = householdResponse.data;
          if (!household || householdResponse.status !== 200) {
            console.log('User has no household. Redirecting to CreateHouseholdView...');
            router.push('/create-household'); // Redirect to CreateHouseholdView
            return;
          }
          else {
            householdId.value = household.id;
            console.log('household ID: ', household.id);

            ownerId.value = household.adminId;
            console.log('User is admin: ', isOwner.value);

            householdName.value = household.name;
            console.log('household name: ', household.name);

            if(isOwner.value) {
              inviteCode.value = household.inviteCode;
              console.log('household invite code: ', household.inviteCode);
            }

            address.value = household.location;
            console.log('household address: ', household.location);

            meetingPoint.value = household.meetingPoint;
            console.log('household meeting point: ', household.meetingPoint);
            isLoading.value = false;


            storageItems.value = await getAllItems();
            members.value = await getHouseholdMembers(household.id);
            users.value = await getHouseholdUsers(household.id);
            groups.value = await getCurrentGroups();

          }
        })
        .catch((error) => {
          console.error('Error fetching household data:', error);
          if(error.response && error.response.status === 404) {
            console.log('household not found. Redirecting to CreateHouseholdView...');
            router.push('/create-household'); // Redirect to CreateHouseholdView
          }
        });
      } else {
        console.log('User is not authenticated or not in a household. Redirecting to CreateHouseholdView...');
        router.push('/create-household'); // Redirect to CreateHouseholdView
      }

  });


</script>
<template>
  <main>
    <div class="intro">
      <h1>Husstand</h1>
      <h2>{{ householdName }}</h2>
    </div>
    <AlertModal
      v-if="showModal"
      :title="alertTitle"
      :description="alertDescription"
      :visible="showModal"
      :close-text="cancleButtonText"
      :confirm-text="confirmButtonText"
      @close="closeAlert"
      @confirm="handleConfirm"
    >
    </AlertModal>
    <div class="grid-container">
      <StorageList
        :title="'Beredskapslager'"
        :items="storageItems"
        :category="'ALL'"
        :is-clickable="true"
      />
      <AllUsersList :users="users" :members="members" :ownerId="ownerId" :isEditable="false"/>
      <GroupCard
        :title="'Beredskapsgrupper'"
        :groups="groups" />


    </div>

    <div class="grid-container">
      <InformationCard
        v-if="isOwner"
        :title="'Administrer husstand'"
        :description="'Her kan du se og redigere husstands informasjon.'"
        :link="'/edit-household'"
      />
      <InformationCard
        @click="handleLeaveHousehold()"
        :title="'Forlat husstand'"
        :description="'Trykk her for å forlate husstanden.'"
        :danger="true"
      />
      <div v-if="isLoading" class="loading">Laster inn kart...</div>
      <MiniMap v-else :markers="[address, meetingPoint]" :center="[address.latitude, address.longitude]" :zoom="15" />

    </div>

    <div class="grid-container">
      <InviteCodeCard
        v-if="isOwner"
        :invite-code="inviteCode"
      />
    </div>
  </main>
</template>
