<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import HouseholdCard from '@/components/household_and_groups/HouseholdCard.vue';
import type { UserDTO } from '@/types/dto/UserDTO';
import { getUserId } from '@/api/authentication';
import type { MemberDto } from '@/types/dto/MemberDto';
import ListEntry from './ListEntry.vue';
import { addMember, setHouseholdOwner, updateMember } from '@/api/household';
import MemberInput from './MemberInput.vue';
import AlertModal from '../common/AlertModal.vue';
import router from '@/router';

const props = defineProps({
  id: {
    type: String,
    required: false,
  },
  listTitle: {
    type: String,
    required: false,
  },
  isMembers: {
    type: Boolean,
    default: false,
  },
    users: {
    type: Array as () => Array<UserDTO | MemberDto>,
    default: () => [],
  },
  isEditable: {
    type: Boolean,
    default: false,
  },
  ownerId: {
    type: Number,
    required: false,
  },
  handleRemove: {
    type: Function,
    required: true,
  },
});

const displayAddMember = ref(false);
const selectedUser = ref<UserDTO | undefined>(undefined);
const selectedMember = ref<MemberDto | undefined>(undefined);
const showModal = ref(false);


const isOwner = (userId: Number) => {
  return userId === props.ownerId;
};

const isCurrentUser = (userId: Number) => {
  return userId === getUserId();
};

function isUserDTO(user: UserDTO | MemberDto): user is UserDTO {
  return 'email' in user;
}

const title = (user: UserDTO) => {
  let result = `${user.firstName} ${user.lastName}`;
  return result;
};

const titleInfo = (user: UserDTO) => {
  let result = '';
  if (user.id !== undefined && isOwner(user.id)) {
    result += ' - Eier';
  }
  if (user.id !== undefined && isCurrentUser(user.id)) {
    result += ' - Deg';
  }
  return result;
};

const openMemberEdit = (member: MemberDto) => {
  selectedMember.value = member;
  displayAddMember.value = true;
};

const openUserEdit = (user: UserDTO) => {
  selectedUser.value = user;
  showModal.value = true;
};

const openNewMember = () => {
  selectedMember.value = undefined;
  displayAddMember.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedUser.value = undefined;
};
const closeMemberInput = () => {
  displayAddMember.value = false;
  selectedMember.value = undefined;
};

const memberTitle = (member: MemberDto) => {
  let result = `${member.firstName} ${member.lastName}`;
  return result;
};


const handleSavedMember = async (member: MemberDto) => {
  // Logic to handle adding a member
  console.log('Legger til medlem...', member);

  // Reset the input fields in MemberInput
  displayAddMember.value = false; // Hide the input field after saving
  // Emit the event to the parent component
  try {
    // Call the API to add the member
    let newMember;
    if(member.id !== undefined) {
      newMember = await updateMember(member);
      props.users.splice(props.users.findIndex((user) => user.id === member.id), 1, newMember);
    } else {
      newMember = await addMember(member);
      props.users.push(newMember);

    }
    console.log('Lokale medlemmer er nå', newMember);
    // Add the new member to the local array
    console.log('Medlemmer etter lagring: ', props.users); // Log the updated array
  } catch (error) {
    console.error('Feil ved lagring av medlem: ', error);
  }
};

console.log('IsEditable: {}, IsUsers: {}', props.isEditable, props.isMembers);

const setUserAsOwner = async (userId: number) => {
  console.log(`Setting user with ID ${userId} as owner`);
  // Add logic here to update the owner, e.g., call an API or update state
  try {
    // Call the API to set the user as owner
    const reponse = await setHouseholdOwner(userId);
    console.log('User set as owner:', userId);
    console.log('Response:', reponse);
    router.push({ path: '/household' });
    closeModal();
  } catch (error) {
    console.error('Error setting user as owner:', error);
  }

};

</script>
<template>
  <ul class="entry-list" :id="id">
  <h2 v-if="users.length > 0" class="list-subtitle">{{ listTitle }}</h2>
  <li
      v-for="(user, index) in users"
      class="entry"
      :style="{ cursor: isEditable ? 'pointer' : 'default' }"
      :key="index"
    >
    <ListEntry
      :title="isUserDTO(user) ? title(user) : memberTitle(user)"
      :titleInfo="isUserDTO(user) ? titleInfo(user) : ''"
      :subTitle="isUserDTO(user) ? user.email : user.memberType"
      :isEditable="user.id !== undefined && (isEditable && (isUserDTO(user) && (!isCurrentUser(user.id) && !isOwner(user.id))||!isUserDTO(user)))"
      @remove="props.handleRemove(index)"
      @edit="isUserDTO(user) ? openUserEdit(user) : openMemberEdit(user)"
    />
    </li>
  </ul>
  <div v-if="isEditable && isMembers" class="container">
    <MemberInput
      v-if="displayAddMember"
      :member="selectedMember"
      @saveMember="handleSavedMember"
      @close="closeMemberInput"/>
    <button v-else @click="openNewMember" type="button">
      Legg til medlem +
    </button>
  </div>
  <AlertModal
    v-if="showModal"
    title="Sett som eier"
    :description="'Er du sikker på at du vil sette ' + (selectedUser?.firstName || '') + ' som eier? Du vil miste tilgang til å redigere husstanden din.'"
    :confirmText="'Sett som eier'"
    :closeText="'Avbryt'"
    :user="selectedUser"
    @close="closeModal"
    @confirm="selectedUser?.id !== undefined && setUserAsOwner(selectedUser.id)"
  />
</template>
