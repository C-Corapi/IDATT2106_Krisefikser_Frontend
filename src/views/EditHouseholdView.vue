<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';
  import AddMember from '@/components/AddMembers.vue';
  import AddStorageItem from '@/components/AddStorageItem.vue';
import type { MemberRequest } from '@/types/dto/MemberRequest';

  const title = 'Rediger husstand';
  const description = 'Vennligst oppgi nødvendig informasjon for å redigere husstand.';

  const householddNameText = 'Navn på husstand';
  const householdNamePlaceholder = 'Skriv inn husstandens navn';

  const addressText = 'Adresse';
  const addressPlaceholder = 'Skriv inn adressen din';

  const meetingPointText = 'Møtested';
  const meetingPointPlaceholder = 'Skriv inn møtestedet';

  const editButton = 'Rediger husstand';

  const joinExistingText = 'Ønsker du å bli med i en eksisterende husstand?';
  const joinExistingButton = 'Bli med i husstand med invitasjonskode';

  const router = useRouter();

  const errorMessage = ref('');
  const householdName = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberRequest[]>([]);
  const storageItems = ref([]);





  const isHouseholdNameValid = ref<boolean | undefined>(undefined);
  const isAddressValid = ref<boolean | undefined>(undefined);



  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const validateHouseholdName = (householdName: string): boolean => /^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(householdName.trim());
  const validateAddress = (address: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.trim()) && address.length >= 6 && address.length <= 40;

// Watchers for dynamic validation
watch(householdName, (newValue) => {
  isHouseholdNameValid.value = validateHouseholdName(newValue);
});


watch(address, (newValue) => {
  isAddressValid.value = validateAddress(newValue);
});




  const handleSave = async () => {
  try {
    console.log('Validation states:', {
        isHouseholdNameValid: isHouseholdNameValid.value,
        isAddressValid: isAddressValid.value,
      });

    if (!isHouseholdNameValid.value || !isAddressValid.value) {
      errorMessage.value = 'Vennligs fyll inn de nødvendige feltene.';
      return;
    }
    const householdData = {
      householdName: householdName.value,
      address: address.value,
      meetingPoint: meetingPoint.value,
      members: members.value,
    };
    console.log('Household data:', householdData);

    errorMessage.value = '';
    router.push({ path: '/storage'});

  } catch (error) {
    console.error('Error during registration:', error);
    errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.';
  }
};


const handleSaveMembers = (event: MemberRequest[]) => {
  members.value = event;
};

const handleSaveStorageItems = (event: any) => {
  console.log('Saved emergency item:', event);
  storageItems.value = event;
};

</script>

<template>
  <div class="register-container">
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>

    <!-- Error message display -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>
    <form @submit.prevent="handleSave">
      <div class="form-columns">
        <div class="column">
          <h4>Husstands informasjon</h4>

          <FormInput
          id="household-name"
          :label="householddNameText"
          :model-value="householdName"
          :placeholder="householdNamePlaceholder"
          :required="true"
          :is-valid="isHouseholdNameValid"
          @update:model-value="(value) => (householdName = value)"
        />

        <FormInput
          id="address"
          :label="addressText"
          :model-value="address"
          :placeholder="addressPlaceholder"
          :required="true"
          :is-valid="isAddressValid"
          @update:model-value="(value) => (address = value)"
        />

        <FormInput
          id="meeting-point"
          :label="meetingPointText"
          :model-value="meetingPoint"
          :placeholder="meetingPointPlaceholder"
          :required="true"
          :is-valid="isAddressValid"
          @update:model-value="(value) => (address = value)"
        />
      </div>

        <div class="column">
          <AddMember @saveMembers="(event) => handleSaveMembers(event)"/>
        </div>

        <div class="column">
          <AddStorageItem @saveStorageItems="(event) => handleSaveStorageItems(event)"/>
        </div>

      </div>
      <div>
        <button type="submit" :style="{ marginTop: '50px' }">{{ editButton }}</button>
      </div>
    </form>

    <div class="card">
      <h3>{{ joinExistingText }}</h3>
      <button class="register" @click="routeToLogin">{{ joinExistingButton }}</button>
    </div>
    </div>
</template>

<style scoped>

.register-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
}


#phone_number {
  width: 15vw;
}


input {
  width: 25vw;
  height: 4vh;
  border: none;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  padding: 10px;
  font-size: 16px;
}

label {
  margin: 10px;
}

/* Added error message styling */
.error-message {
  color: #ff4d4d;
  background-color: rgba(255, 77, 77, 0.1);
  border: 1px solid #ff4d4d;
  border-radius: 4px;
  padding: 10px 15px;
  margin: 10px 0;
  width: 80%;
  text-align: center;
  font-weight: 500;
}
</style>
