<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import type { UserDTO } from '@/types/dto/UserDTO';
import type { MemberDto } from '@/types/dto/MemberDto';
import UsersList from './UsersList.vue';
import { removeHouseholdMember, removeHouseholdUser } from '@/api/household';
import { getUserId } from '@/services/jwtService';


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
  isMembers: {
    type: Boolean,
    default: false,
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
  const jwtId = getUserId();
  console.log('Current user ID:', jwtId);
  return userId === jwtId;
};

const handleRemoveUser = async (index: number) => {
  const userDto = props.users[index];

  try {
    if(userDto.id !== undefined){
      if((isOwner(userDto.id) || isCurrentUser(userDto.id))) {
        emit('isOwnerAlert');
        return;
      }
      console.log('Removing user:', userDto);
      // Call the API to remove the user from the household
      await removeHouseholdUser(userDto.id);
      props.users.splice(index, 1);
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
  <h2 class="list-title">{{ title }}</h2>
  <UsersList id="user-list" list-title="Registrerte brukere" :users="users" :isEditable="isEditable"
             :ownerId="ownerId" :handleRemove="handleRemoveUser"/>
  <UsersList id="member-list" list-title="Ikke-registrerte medlemmer" :users="members" :is-members="isMembers"
             :isEditable="isEditable" :handleRemove="handleRemoveMember"/>
</div>
</template>
