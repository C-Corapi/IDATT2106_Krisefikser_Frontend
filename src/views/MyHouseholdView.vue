<script setup lang="ts">
import { onMounted, ref } from 'vue'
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


const showUserModal = ref(false);

  const errorMessage = ref('');
  const householdId = ref();
  const householdName = ref('');
  const inviteCode = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberDto[]>([]);
  const users = ref<UserDTO[]>([]);
  const storageItems = ref<ItemThumbnail[]>([]);



const selectedUser = ref<UserDTO>()

const openModal = (user: UserDTO) => {

  selectedUser.value = user
}

const closeModal = () => {
  showUserModal.value = false
  selectedUser.value = undefined;
}


const handleDeleteUser = () => {
  if (selectedUser.value && 'id' in selectedUser.value) {
    users.value = users.value.filter(u => selectedUser.value && 'id' in selectedUser.value && u.id !== selectedUser.value.id)
  }
  closeModal()
}

onMounted(() => {
  // Fetch initial data if needed
  // For example, you can fetch existing household data here
  console.log('Fetching initial data...');
  getCurrentUserHousehold()
    .then(async (householdResponse) => {
      const household = householdResponse.data;
      if (household) {
        householdId.value = household.id;
        if(household.adminId !== getUserId()) {
          console.error('Household admin ID, ' + household.adminId + ' does not match current user ID, ' + getUserId());
          errorMessage.value = 'Du har ikke tilgang til å redigere denne husstanden.';
          return;
        }
        householdName.value = household.name;
        inviteCode.value = household.inviteCode;

        storageItems.value = await getAllItemsByType();

        members.value = await getHouseholdMembers(household.id);
        users.value = await getHouseholdUsers(household.id);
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
    <div class="invite-container">
        <h2 class="invite-title">Invitasjonskode</h2>
        <h2 class="invite-code">{{ inviteCode }}</h2>
    </div>
  </div>
</template>


<style scoped>

/** SE OGSÅ MAIN.CSS */

.invite-container {
  background-color: var(--color-blue);
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-header-text);
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 1rem;
  padding: 1rem;
}

.invite-title {
  font-size: 2rem;
  color: var(--color-header-text);
  margin-bottom: 1rem;
}

.invite-code {
  border: 4px solid var(--color-orange);
  border-radius: 1rem;
  background-color: var(--color-blue);
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-header-text);
  margin-bottom: 1rem;
}



.entry-container {
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  gap: 2rem;
}


</style>
