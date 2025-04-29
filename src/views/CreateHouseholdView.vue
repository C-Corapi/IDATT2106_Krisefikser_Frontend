<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';
  import { validateAddress }  from '@/api/util/addressValidation.ts';
  import type { MemberRequest } from '@/types/dto/MemberRequest';
  import { createHousehold } from '@/api/apiHousehold.ts';
  import { createMarker } from '@/api/apiMapMarker.ts';
  import type { HouseholdDto } from '@/types/dto/HouseholdDto';
  import type { MarkerDto } from '@/types/dto/MarkerDto';

  const title = 'Opprett husstand';
  const description = 'Vennligst oppgi nødvendig informasjon for å opprette husstand.';

  const householddNameText = 'Navn på husstand';
  const householdNamePlaceholder = 'Skriv inn husstandens navn';

  const addressText = 'Adresse';
  const addressPlaceholder = 'Skriv inn adressen din';

  const meetingPointText = 'Møtested';
  const meetingPointPlaceholder = 'Skriv inn møtestedet';

  const createButton = 'Opprett husstand';

  const joinExistingText = 'Ønsker du å bli med i en eksisterende husstand?';
  const joinExistingButton = 'Bli med i husstand med invitasjonskode';

  const router = useRouter();

  const errorMessage = ref('');
  const householdName = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberRequest[]>([]);
  const emergencyItems = ref([]);





  const isHouseholdNameValid = ref<boolean | undefined>(undefined);
  const isAddressValid = ref<boolean | undefined>(undefined);
  const isMeetingPointValid = ref<boolean | undefined>(undefined);




  const routeToHouseInviteCode = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'house-invite-code' }); // Assuming you have a route named 'Register'
    console.log('Navigating to house invite code page...');
  };

  const validateHouseholdName = (householdName: string): boolean => /^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(householdName.trim());

  // Watchers for dynamic validation
  watch(householdName, (newValue) => {
    isHouseholdNameValid.value = validateHouseholdName(newValue);
  });


  watch(address, async (newValue) => {
    isAddressValid.value = await validateAddress(newValue);
  });

  watch(meetingPoint, async (newValue) => {
    isMeetingPointValid.value = await validateAddress(newValue);
  });


  const handleCreate = async () => {
  try {
    console.log('Validation states:', {
        isHouseholdNameValid: isHouseholdNameValid.value,
        isAddressValid: isAddressValid.value,
      });

    if (!isHouseholdNameValid.value || !isAddressValid.value || !isMeetingPointValid.value) {
      errorMessage.value = 'Vennligs fyll inn de nødvendige feltene.';
      return;
    }

    // Create markers for address and meeting point
    const addressData = {
      name: address.value,
      description: 'Husstandens adresse',
      category: 'HJEM',
      address: address.value,
    } as MarkerDto;

    const meetingPointData = {
      name: 'Møtested',
      description: 'Møtested for husstanden',
      category: 'MØTESTED',
      address: meetingPoint.value,
    } as MarkerDto;

    const addressMarker: MarkerDto = await createMarker(addressData);
    const meetingPointMarker: MarkerDto = await createMarker(meetingPointData);

    const householdData = {
      name: householdName.value,
      location: addressMarker,
      meetingPoint: meetingPointMarker,
    } as HouseholdDto;

    createHousehold(householdData)
      .then((response) => {
        console.log('Household created successfully:', response);
        // Handle success, e.g., navigate to another page or show a success message
      })
      .catch((error) => {
        console.error('Error creating household:', error);
        // Handle error, e.g., show an error message
      });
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

const handleSaveEmergencyItem = (event: any) => {
  console.log('Saved emergency item:', event);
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
    <form @submit.prevent="handleCreate">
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
          :is-valid="isMeetingPointValid"
          @update:model-value="(value) => (meetingPoint = value)"
        />
      </div>
      </div>
      <div>
        <button type="submit" :style="{ marginTop: '50px' }">{{ createButton }}</button>
      </div>
    </form>

    <div class="card">
      <h3>{{ joinExistingText }}</h3>
      <button class="register" @click="routeToHouseInviteCode">{{ joinExistingButton }}</button>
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
