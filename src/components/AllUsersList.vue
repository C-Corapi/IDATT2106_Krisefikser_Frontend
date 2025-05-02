<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import type { UserDTO } from '@/types/dto/UserDTO';
import type { MemberDto } from '@/types/dto/MemberDto';
import { getUserId } from '@/api/authentication';
import { removeHouseholdMember, removeHouseholdUser } from '@/api/apiHousehold';

const props = defineProps({
  title: {
    type: String,
    default: 'Beboere',
    required: false,
  },
  users: {
    type: Array as () => UserDTO[],
    default: () => [],
    required: false,
  },
  members: {
    type: Array as () => MemberDto[],
    default: () => [],
    required: false,
  },
  ownerId: {
    type: Number,
    required: false,
  },
  isEditable: {
    type: Boolean,
    default: true,
    required: true,
  },
})

const emit = defineEmits(['isOwnerAlert']);


const isOwner = (userId: Number) => {
  console.log('Current user ID:', props.ownerId);
  return userId === props.ownerId;
};

const isCurrentUser = (userId: Number) => {
  console.log('Current user ID:', getUserId());
  return userId === getUserId();
};

const handleRemoveUser = async (userDto: UserDTO) => {

  try {
    if(userDto.id !== undefined){
      if((isOwner(userDto.id) || isCurrentUser(userDto.id))) {
        emit('isOwnerAlert');
        return;
      }
      console.log('Removing user:', userDto);
      // Call the API to remove the user from the household
      await removeHouseholdUser(userDto.id);
      props.users.splice(props.users.indexOf(userDto), 1);
      console.log('Removed user:', userDto);
    }
  } catch (error) {
    console.error('Error removing user:', error);
  }

};

const handleRemoveMember = async (index: number) => {
  const member = props.members[index];
  console.log('Removing member:', member);
  // Emit the event to the parent component
  try {
    // Call the API to remove the member
    await removeHouseholdMember(member.id);
    // Remove the member from the local array
    props.members.splice(index, 1);
    console.log('Removed member:', member);
  } catch (error) {
    console.error('Error removing member:', error);
  }
};


</script>



<template>
<div class="list-container">

  <h4 class="list-title">{{ title }}</h4>
  <ul class="entry-list">
    <h2 v-if="users.length > 0 && !isEditable" class="underline">Brukere</h2>
    <li
      v-for="(user, index) in users"
      class="entry"
      :style="{ cursor: isEditable ? 'pointer' : 'default' }"
      :key="index"
    >
      <div class="entry-container">
        <div class="entry-text">
          <div class="entry-title-container">
          <div class="entry-title">{{ user.firstName }} {{ user.lastName }}
            <span v-if="user.id !== undefined && isOwner(user.id)"> - Eier</span>
            <span v-if="user.id !== undefined && isCurrentUser(user.id)"> - Deg</span>

          </div>

          <button v-if="isEditable" class="remove-button" @click="() => handleRemoveUser(user)" aria-label="Remove member">
              ✕
          </button>
          </div>
          <div class="entry-subtitle">{{ user.email }}</div>
        </div>
      </div>
    </li>

    <h2 v-if="members.length > 0 && !isEditable" class="underline">Medlemmer</h2>
    <li
      v-for="(member, index) in members"
      class="entry"
      :key="index"
    >
      <div class="entry-container">
        <div class="entry-text">
          <div class="entry-title-container">
            <div class="entry-title">
              {{ member.firstName }} {{ member.lastName }}
            </div>
            <button v-if="isEditable "class="remove-button" @click="handleRemoveMember(index)" aria-label="Remove member">
              ✕
            </button>
          </div>

          <div class="entry-subtitle">{{ member.memberType }}</div>
        </div>
      </div>
    </li>
  </ul>
</div>
</template>

<style scoped>
.remove-button {
  width: auto;
  height: auto;
  margin: 0 0 0 1rem;
  background: none;
  border: none;
  color: var(--color-danger);
  font-size: 1.2rem;
  cursor: pointer;
  transition: color 0.2s ease;
}

</style>
