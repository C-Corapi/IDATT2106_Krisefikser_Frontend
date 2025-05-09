<script setup lang="ts">
  import { onMounted, ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
  import { validateAddress }  from '@/util/inputValidation.ts';
  import type { MemberDto } from '@/types/dto/MemberDto.ts';
  import { createHousehold, hasHousehold } from '@/api/household';
  import { createMarker } from '@/api/mapMarker';
  import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts';
  import type { MarkerDto } from '@/types/dto/MarkerDto.ts';
import AlertModal from '@/components/common/AlertModal.vue';
  import { getCoordinatesFromAddress } from '@/api/nominatimLocation'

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
  const showModal = ref(false);
  const householdName = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberDto[]>([]);
  const emergencyItems = ref([]);





  const isHouseholdNameValid = ref<boolean | undefined>(undefined);
  const isAddressValid = ref<boolean | undefined>(undefined);
  const isMeetingPointValid = ref<boolean | undefined>(undefined);




  const routeToHouseInviteCode = () => {
    router.push({ path: '/house-invite-code' });
    console.log('Navigating to house invite code page...');
  };

  const validateHouseholdName = (householdName: string): boolean =>
  /^[\p{L}]+(?: [\p{L}]+)*$/u.test(householdName.trim());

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

    // Get coordinates for address and meeting point
    const addressCoordinates = await getCoordinatesFromAddress(address.value);
    const meetingPointCoordinates = await getCoordinatesFromAddress(meetingPoint.value);

    // Create markers for address and meeting point
    const addressData = {
      name: address.value,
      description: 'Husstandens adresse',
      category: 'HJEM',
      latitude: addressCoordinates.latitude,
      longitude: addressCoordinates.longitude,
    } as MarkerDto;

    const meetingPointData = {
      name: 'Møtested',
      description: 'Møtested for husstanden',
      category: 'MØTESTED',
      latitude: meetingPointCoordinates.latitude,
      longitude: meetingPointCoordinates.longitude,
    } as MarkerDto;


    const householdData = {
      name: householdName.value,
      location: addressData,
      meetingPoint: meetingPointData,
    } as HouseholdDto;

    createHousehold(householdData)
      .then((response) => {
        console.log('household created successfully:', response);
        // Handle success, e.g., navigate to another page or show a success message
      })
      .catch((error) => {
        console.error('Error creating household:', error);
        // Handle error, e.g., show an error message
      });
    console.log('household data:', householdData);

    errorMessage.value = '';
    router.push({ path: '/storage'});

  } catch (error) {
    console.error('Error during registration:', error);
    errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.';
  }
};


const handleSaveMembers = (event: MemberDto[]) => {
  members.value = event;
};

const handleSaveEmergencyItem = (event: any) => {
  console.log('Saved emergency item:', event);
};

onMounted(() => {
  // Perform any necessary setup or data fetching here
  console.log('Component mounted');
  // Check if the user is already part of a household
  hasHousehold()
    .then((response: boolean) => {
      if (response) {
        console.log('User is already part of a household');
        showModal.value = true; // Show the modal

      } else {
        console.log('User is not part of a household');
      }
    })
    .catch((error) => {
      console.error('Error checking household membership:', error);
    });

});

const closeModal = () => {
  showModal.value = false;
  router.push({ path: '/storage' }); // Redirect to another page if needed
};

</script>

<template>
  <main>
  <div class="register-container">
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>

    <!-- Error message display -->

    <AlertModal
      v-if="showModal"
      title="Already in a Household"
      description="You are already part of a household. To create a new one, you must leave your current household first."
      :visible="showModal"
      @close="closeModal"
    >
    </AlertModal>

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
      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>
    </form>

    <div class="card">
      <h3>{{ joinExistingText }}</h3>
      <button class="register" @click="routeToHouseInviteCode">{{ joinExistingButton }}</button>
    </div>
    </div>
  </main>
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
