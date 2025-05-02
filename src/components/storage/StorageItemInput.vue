<script setup lang="ts">
import { computed, ref } from 'vue';
import FormInput from '@/components/common/FormInput.vue';
import FormSelect from '@/components/common/FormSelect.vue';
import type { MemberDto } from '@/types/dto/MemberDto.ts';


const firstNameText = 'Fornavn';
const firstNamePlaceholder = 'Skriv inn fornavnet på medlemmet';
const lastNameText = 'Etternavn';
const lastNamePlaceholder = 'Skriv inn etternavnet medlemmet';
const memberTypeText = 'Medlemstype';
const memberTypePlaceholder = 'Velg medlemstype';
const memberTypeOptions = [
  { value: 'ADULT', text: 'Voksen' },
  { value: 'CHILD', text: 'Barn' },
  { value: 'PET', text: 'Dyr' }
];

const addButton = 'Lagre medlem';
const errorMessage = ref('');
const firstName = ref('');
const lastName = ref('');
const memberType = ref('ADULT');

const isFirstNameValid = ref<boolean | undefined>(undefined);
const isLastNameValid = ref<boolean | undefined>(undefined);

const emit = defineEmits(['addStorageItem']);
const handleAddMember = () => {
  // Logic to handle adding a member
  console.log('Legger til beredskapsgjenstand...');
  // Emit the event to the parent component
  emit('addStorageItem', { firstName: firstName.value, lastName: lastName.value, memberType: memberType.value} as MemberDto);
};

</script>

<template>
  <form>
  <FormInput
    id="first_name"
    :label="firstNameText"
    :model-value="firstName"
    :placeholder="firstNamePlaceholder"
    :required="true"
    :is-valid="isFirstNameValid"
    @update:model-value="(value) => (firstName = value)"
  />

  <FormInput
    id="last_name"
    :label="lastNameText"
    :model-value="lastName"
    :placeholder="lastNamePlaceholder"
    :required="true"
    :is-valid="isLastNameValid"
    @update:model-value="(value) => (lastName = value)"
  />

  <FormSelect
    id="member_type"
    :label="memberTypeText"
    :model-value="memberType"
    :placeholder="memberTypePlaceholder"
    :required="true"
    :is-valid="undefined"
    :options="memberTypeOptions"
    @update:model-value="(value) => (memberType = value)"
  />
  <button type="submit" @click.prevent="handleAddMember">
    {{ addButton }}
  </button>
  </form>
</template>
