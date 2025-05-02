<script setup lang="ts">
import { ref, watch } from 'vue';
import HouseholdCard from '@/components/household_and_groups/HouseholdCard.vue';
import type { UserDTO } from '@/types/dto/UserDTO.ts';


const users = ref<UserDTO[]>([]);

const props = defineProps({
  users: {
    type: Array<UserDTO>,
    default: () => [],
  },
});


const emit = defineEmits(['removedUser']);

const handleRemoveUser = (index: number) => {
  console.log('Fjerner bruker: ', users.value[index]);
  // Remove the user from the users array
  users.value.splice(index, 1);
  console.log('Oppdaterte brukere: ', users.value); // Log the updated array
  // Emit the event to the parent component
  emit('removedUser', { users: users.value });
};

// Watch for changes in the users prop and update the local users array
watch(() => props.users, (fetchedUsers) => {
  users.value = fetchedUsers;
  console.log('Oppdaterte brukere fra props: ', users.value); // Log the updated array
}, { immediate: true });

</script>
<template>
  <h4>Brukere</h4>
  <div v-for="(user, index) in users" :key="index">
    <HouseholdCard :cardTitle="`${user.firstName} ${user.lastName}`" :cardDescription="`
    ${user.email}`"  @removeUser="() => handleRemoveUser(index)" />
  </div>
</template>
