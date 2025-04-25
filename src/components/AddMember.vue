<script setup lang="ts">
import { computed, ref } from 'vue';
import MemberInput from '@/components/MemberInput.vue';
import type { MemberRequest } from '@/types/dto/MemberRequest.ts';
import MembersContainer from '@/components/MembersContainer.vue';

const addNewButton = 'Legg til medlem +';

const members = ref<MemberRequest[]>([]);

const displayAddMember = ref(false);
defineProps({
  members: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['saveMembers']);

const handleSavedMember = (member: MemberRequest) => {
  // Logic to handle adding a member
  console.log('Legger til medlem...');

  // Add the new member to the members array
  members.value.push(member);

  // Emit the event to the parent component
  emit('saveMembers', { members: members.value });
};

const handleRemoveMember = (member: MemberRequest) => {
  console.log('Fjerner medlem: ', member);
  // Remove the member from the members array
  members.value = members.value.filter((m) => m !== member);
  console.log('Oppdaterte medlemmer: ', members.value); // Log the updated array
  // Emit the event to the parent component
  emit('saveMembers', { members: members.value });
};

</script>
<template>
  <h4>Medlemmer</h4>
  <div v-for="(member, index) in members" :key="index">
    <MembersContainer :member="member" @removeMember="(event) => handleRemoveMember(event)"/>
  </div>
  <MemberInput v-if="displayAddMember" @addMember="(event) => handleSavedMember(event)"/>
  <button v-if="!displayAddMember" @click="() => displayAddMember = true" type="button">
    {{ addNewButton }}
  </button>
  <button v-if="displayAddMember" type="button" @click.prevent="() => displayAddMember = false">
    Avbryt
  </button>
</template>
