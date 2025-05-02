<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import MemberInput from '@/components/household_and_groups/MemberInput.vue';
import type { MemberDto } from '@/types/dto/MemberDto.ts';
import HouseholdCard from '@/components/household_and_groups/HouseholdCard.vue';
import { addMember } from '@/api/apiHousehold.ts';

const addNewButton = 'Legg til medlem +';

const members = ref<Array<MemberDto>>([]);

const displayAddMember = ref(false);
const props = defineProps({
  members: {
    type: Array<MemberDto>,
    default: () => [],
  },
});

const handleSavedMember = async (member: MemberDto) => {
  // Logic to handle adding a member
  console.log('Legger til medlem...', member);

  // Add the new member to the members array
  members.value.push(member);

  console.log('Oppdaterte medlemmer: ', members.value); // Log the updated array

  // Reset the input fields in MemberInput
  displayAddMember.value = false; // Hide the input field after saving
  // Emit the event to the parent component
  try {
    // Call the API to add the member
    await addMember(member);
    console.log('Medlem lagt til: ', member);
  } catch (error) {
    console.error('Feil ved lagring av medlem: ', error);
  }
};


const handleRemoveMember = (index: number) => {
  console.log('Fjerner medlem: ', members.value[index]);
  // Remove the member from the members array
  members.value.splice(index, 1);
  console.log('Medlemmer etter sletting: ', members.value); // Log the updated array
  // Emit the event to the parent component

};

watch(() => props.members, (fetchedMembers) => {
  members.value = fetchedMembers;
  console.log('Oppdaterte medlemmer fra props: ', members.value); // Log the updated array
}, { immediate: true });

</script>
<template>
  <h4>Medlemmer</h4>
  <div v-for="(member, index) in members" :key="index">
    <HouseholdCard :cardTitle="`${member.firstName} ${member.lastName}`" :cardDescription="member.memberType" @removeMember="() => handleRemoveMember(index)" />
  </div>
  <MemberInput v-if="displayAddMember" @addMember="(event) => handleSavedMember(event)"/>
  <button v-if="!displayAddMember" @click="() => displayAddMember = true" type="button">
    {{ addNewButton }}
  </button>
  <button v-if="displayAddMember" type="button" @click.prevent="() => displayAddMember = false">
    Avbryt
  </button>
</template>
