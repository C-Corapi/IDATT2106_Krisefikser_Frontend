<script setup lang="ts">
import { ref } from 'vue';
import MemberInput from '@/components/household_and_groups/MemberInput.vue';
import type { StorageItemRequest } from '@/types/dto/StorageItemRequest.ts';
import HouseholdCard from '@/components/household_and_groups/HouseholdCard.vue';
import StorageItemInput from '@/components/storage/StorageItemInput.vue';

const addNewButton = 'Legg til medlem +';
const storageItems = ref<StorageItemRequest[]>([]);

const displayAddStorageItem = ref(false);
const props = defineProps({
  storageItems: {
    type: Array<StorageItemRequest>,
    default: () => [],
  },
});

const emit = defineEmits(['saveStorageItems']);

const handleSavedStorageItem = (storageItem: StorageItemRequest) => {
  // Logic to handle adding a storage item
  console.log('Legger til beredskapsgjenstand...');

  // Add the new storage item to the storageItems array
  storageItems.value.push(storageItem);

  console.log('Oppdaterte beredskapslager: ', storageItems.value); // Log the updated array

  // Reset the input fields in MemberInput
  displayAddStorageItem.value = false; // Hide the input field after saving
  // Emit the event to the parent component
  emit('saveStorageItems', { storageItems: storageItems.value });
};


const handleRemoveStorageItem = (index: number) => {
  console.log('Fjerner medlem: ', storageItems.value[index]);
  // Remove the storage item from the storageItems array
  storageItems.value.splice(index, 1);
  console.log('Oppdaterte medlemmer: ', storageItems.value); // Log the updated array
  // Emit the event to the parent component
  emit('saveStorageItems', { storageItems: storageItems.value });
};

</script>
<template>
  <h4>Beredskapslager</h4>
  <div v-for="(storageItem, index) in storageItems" :key="index">
    <HouseholdCard :cardTitle="storageItem.itemType" @removeMember="() => handleRemoveStorageItem(index)" />
  </div>
  <StorageItemInput v-if="displayAddStorageItem" @addStorageItem="(event) => handleSavedStorageItem(event)"/>
  <button v-if="!displayAddStorageItem" @click="() => displayAddStorageItem = true" type="button">
    {{ addNewButton }}
  </button>
  <button v-if="displayAddStorageItem" type="button" @click.prevent="() => displayAddStorageItem = false">
    Avbryt
  </button>
</template>
