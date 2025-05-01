<script setup lang="ts">
  import { onMounted, ref, watch } from 'vue'
  import UserModal from '../components/UserModal.vue'
  import type { UserDTO } from '@/types/dto/UserDTO';
  import { getCurrentUserHousehold, getHouseholdMembers, getHouseholdUsers } from '@/api/apiHousehold';
  import type { HouseholdDto } from '@/types/dto/HouseholdDto';
  import { getUserId } from '@/api/authentication';
  import type { MemberDto } from '@/types/dto/MemberDto';
  import { getLocationByCoordinates } from '@/api/apiLocation';
  import AllUsersList from '@/components/AllUsersList.vue';
  import StorageList from '@/components/StorageList.vue';
  import type { ItemThumbnail } from '@/types/ItemThumbnail';
  import { getAllItemsByType } from '@/api/storage';
  import TheMap from '@/components/TheMap.vue';
  import type { MarkerDto } from '@/types/dto/MarkerDto';
import MiniMap from '@/components/MiniMap.vue';
import { Marker } from '@vue-leaflet/vue-leaflet/dist/src/functions';
import InviteCodeCard from '@/components/InviteCodeCard.vue';


  const showUserModal = ref(false);

  const householdId = ref();
  const householdName = ref('');
  const inviteCode = ref('');
  const address = ref<MarkerDto>(Object() as MarkerDto);
  const meetingPoint = ref<MarkerDto>(Object() as MarkerDto);
  const isAdmin = ref(false);
  const isLoading = ref(true);
  const members = ref<MemberDto[]>([]);
  const users = ref<UserDTO[]>([]);
  const storageItems = ref<ItemThumbnail[]>([]);


  const selectedUser = ref<UserDTO>()

  const closeModal = () => {
    showUserModal.value = false
    selectedUser.value = undefined;
  }

  onMounted(() => {
    // Fetch initial data if needed
    // For example, you can fetch existing household data here
    console.log('Fetching initial data...');
    getCurrentUserHousehold()
      .then(async (householdResponse) => {
        isLoading.value = true;
        const household = householdResponse.data;
        if (household) {
          householdId.value = household.id;
          console.log('Household ID: ', household.id);

          isAdmin.value = household.adminId === getUserId();
          console.log('User is admin: ', isAdmin.value);

          householdName.value = household.name;
          console.log('Household name: ', household.name);
          if(isAdmin.value) {
            inviteCode.value = household.inviteCode;
            console.log('Household invite code: ', household.inviteCode);
          }
          address.value = household.location;
          console.log('Household address: ', household.location);

          meetingPoint.value = household.meetingPoint;
          console.log('Household meeting point: ', household.meetingPoint);


          storageItems.value = await getAllItemsByType();
          members.value = await getHouseholdMembers(household.id);
          users.value = await getHouseholdUsers(household.id);
          isLoading.value = false;

        }
      })
      .catch((error) => {
        console.error('Error fetching household data:', error);

      });

  });


</script>
<template>
  <div class="intro">
      <h1>Husstand</h1>
      <h3>{{ householdName }}</h3>
  </div>

  <div class="grid-container">
    <StorageList
      :title="'Beredskapslager'"
      :items="storageItems"
      :category="'ALL'"
      :is-clickable="true"
    />
    <AllUsersList :users="users" :members="members"/>

    <div v-if="isLoading" class="loading">Laster inn kart...</div>

    <MiniMap v-else :markers="[address, meetingPoint]" :center="[address.latitude, address.longitude]" :zoom="15" />

    <InviteCodeCard
      v-if="isAdmin"
      :invite-code="inviteCode"
      />
  </div>
</template>
