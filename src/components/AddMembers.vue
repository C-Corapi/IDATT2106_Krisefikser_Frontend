<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MemberInput from '@/components/MemberInput.vue';
import type { MemberRequest } from '@/types/dto/MemberRequest.ts';
import HouseholdCard from '@/components/HouseholdCard.vue';

const addNewButton = 'Legg til medlem +';

const members = ref<MemberRequest[]>([]);

const displayAddMember = ref(false);
const props = defineProps({
  members: {
    type: Array<MemberRequest>,
    default: () => [],
  },
});

const memberTypeOptions = [
  { value: 'ADULT', text: 'Voksen' },
  { value: 'CHILD', text: 'Barn' },
  { value: 'PET', text: 'Dyr' }
];

const emit = defineEmits(['saveMembers']);

const handleSavedMember = (member: MemberRequest) => {
  // Logic to handle adding a member
  console.log('Legger til medlem...');

  // Add the new member to the members array
  members.value.push(member);

  console.log('Oppdaterte medlemmer: ', members.value); // Log the updated array

  // Reset the input fields in MemberInput
  displayAddMember.value = false; // Hide the input field after saving
  // Emit the event to the parent component
  emit('saveMembers', { members: members.value });
};


const handleRemoveMember = (index: number) => {
  console.log('Fjerner medlem: ', members.value[index]);
  // Remove the member from the members array
  members.value.splice(index, 1);
  console.log('Oppdaterte medlemmer: ', members.value); // Log the updated array
  // Emit the event to the parent component
  emit('saveMembers', { members: members.value });
};

watch(props.members, (fetchedMembers) => {
  members.value = fetchedMembers;
  console.log('Oppdaterte medlemmer fra props: ', members.value); // Log the updated array
}, { immediate: true });

</script>
<template>
  <h4>Medlemmer</h4>
  <div v-for="(member, index) in members" :key="index">
    <HouseholdCard :cardTitle="`${member.firstName} ${member.lastName}`" :cardDescription="`${memberTypeOptions.find(option => option.value === member.memberType)?.text}`"  @removeMember="() => handleRemoveMember(index)" />
  </div>
  <MemberInput v-if="displayAddMember" @addMember="(event) => handleSavedMember(event)"/>
  <button v-if="!displayAddMember" @click="() => displayAddMember = true" type="button">
    {{ addNewButton }}
  </button>
  <button v-if="displayAddMember" type="button" @click.prevent="() => displayAddMember = false">
    Avbryt
  </button>
</template>
