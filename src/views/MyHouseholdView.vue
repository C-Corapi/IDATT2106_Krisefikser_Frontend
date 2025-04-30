<script setup lang="ts">
import { onMounted, ref } from 'vue'
import UserModal from '../components/UserModal.vue'
import type { UserDTO } from '@/types/dto/UserDTO';
import { getCurrentUserHousehold, getHouseholdMembers, getHouseholdUsers } from '@/api/apiHousehold';
import type { HouseholdDto } from '@/types/dto/HouseholdDto';
import { getUserId } from '@/api/authentication';
import type { MemberDto } from '@/types/dto/MemberDto';
import { getLocationByCoordinates } from '@/api/apiLocation';
import HouseholdInviteCodeView from './HouseholdInviteCodeView.vue';


const showUserModal = ref(false);

  const errorMessage = ref('');
  const householdId = ref();
  const householdName = ref('');
  const inviteCode = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberDto[]>([]);
  const users = ref<UserDTO[]>([]);
  const storageItems = ref([]);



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

  <div class="container">
    <div class="list-container">

      <h1 class="list-title">Brukere</h1>
      <ul class="entry-list">
        <li
          v-for="user in users"
          class="entry"
          :key="user.id"
        >
          <div class="entry-container">
            <div class="entry-text">
              <div class="entry-title">{{ user.firstName }} {{ user.lastName }}</div>
              <div class="entry-subtitle">{{ user.email }}</div>
            </div>
          </div>
        </li>
        <li
          v-for="(member, index) in members"
          class="entry"
          :key="index"
        >
          <div class="entry-container">
            <div class="entry-text">
              <div class="entry-title">{{ member.firstName }} {{ member.lastName }}</div>
              <div class="entry-subtitle">{{ member.memberType }}</div>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <div class="invite-container">
        <h2 class="invite-title">Invitasjonskode</h2>
        <h2 class="invite-code">{{ inviteCode }}</h2>
    </div>
  </div>
</template>


<style scoped>

/** SE OGSÅ MAIN.CSS */

.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  margin: 2rem;
}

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

.list-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 1px solid var(--color-border, #ccc);
  border-radius: 1rem;
  padding: 1rem;
  background-color: var(--color-background-soft, #f5f5f5);
}

.entry-container {
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  gap: 2rem;
}

.entry-buttons {
  display: flex;
  gap: 0.5rem;
}

.edit-button {
  width: 20px;
  height: 20px;
  background-color: var(--color-orange);
  border-radius: 1rem;
  padding: 0.1rem;
  color: var(--color-white);
  cursor: pointer;
}

.edit-button.one {
  background-color: rgb(41, 188, 0)

}
.edit-button.two {
  background-color: rgb(255, 0, 0)
}

</style>
