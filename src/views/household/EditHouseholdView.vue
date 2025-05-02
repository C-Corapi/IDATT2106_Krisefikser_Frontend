<script setup lang="ts">
  import { onMounted, ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
  import AddMember from '@/components/household_and_groups/AddMembers.vue';
  import type { MemberDto } from '@/types/dto/MemberDto.ts';
  import UsersList from '@/components/household_and_groups/UsersList.vue';
  import type { UserDTO } from '@/types/dto/UserDTO.ts';
  import { getCurrentUserHousehold, getHouseholdMembers, getHouseholdUsers } from '@/api/apiHousehold.ts';
  import { getCoordinatesFromAddress, getLocationByCoordinates } from '@/api/apiLocation.ts'
  import { validateAddress } from '@/api/util/addressValidation.ts';
  import { getUserId } from '@/api/authentication.ts';
  import { updateHousehold } from '@/api/apiHousehold.ts';
  import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts';
  import type { MarkerDto } from '@/types/dto/MarkerDto.ts';
  import { createMarker } from '@/api/apiMapMarker.ts';
  const title = 'Rediger husstand';
  const description = 'Administrer informasjon, medlemmer og brukere i din husstand.';

  const householddNameText = 'Navn på husstand';
  const householdNamePlaceholder = 'Skriv inn husstandens navn';

  const addressText = 'Adresse';
  const addressPlaceholder = 'Skriv inn adressen din';

  const meetingPointText = 'Møtested';
  const meetingPointPlaceholder = 'Skriv inn møtestedet';

  const editButton = 'Oppdater informasjon';


  const router = useRouter();

  const errorMessage = ref('');

  const householdId = ref();
  const householdName = ref('');
  const address = ref('');
  const meetingPoint = ref('');
  const members = ref<MemberDto[]>([]);
  const users = ref<UserDTO[]>([]);
  const storageItems = ref([]);





  const isHouseholdNameValid = ref<boolean | undefined>(undefined);
  const isAddressValid = ref<boolean | undefined>(undefined);
  const isMeetingPointValid = ref<boolean | undefined>(undefined);


  const validateHouseholdName = (householdName: string): boolean =>
  /^[\p{L}]+(?: [\p{L}]+)*$/u.test(householdName.trim());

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

    // Get coordinates for address and meeting point
    const addressCoordinates = await getCoordinatesFromAddress(address.value);
    const meetingPointCoordinates = await getCoordinatesFromAddress(meetingPoint.value);

    const addressData = {
      name: address.value,
      description: 'Husstandens adresse',
      category: 'HJEM',
      latitude: addressCoordinates.latitude,
      longitude: addressCoordinates.longitude,
    } as MarkerDto;

    const meetingPointData = {
      name: meetingPoint.value,
      description: 'Møtested for husstanden',
      category: 'MØTESTED',
      latitude: meetingPointCoordinates.latitude,
      longitude: meetingPointCoordinates.longitude,
    } as MarkerDto;


    const householdData = {
      id: householdId.value,
      name: householdName.value,
      location: addressData,
      meetingPoint: meetingPointData,
    } as HouseholdDto;
    console.log('household data:', householdData);

    updateHousehold(householdData)
      .then((response) => {
        console.log('household created successfully:', response);
        // Handle success, e.g., navigate to another page or show a success message
      })
      .catch((error) => {
        console.error('Error creating household:', error);
        // Handle error, e.g., show an error message
      });

    errorMessage.value = '';
    router.push({ path: '/storage'});

  } catch (error) {
    console.error('Error during registration:', error);
    errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.';
  }
};


const handleSaveMembers = (event: MemberDto[]) => {
  members.value = event;
  console.log('Members:', members.value);

};

const handleRemovedUser = (event: UserDTO) => {
  users.value = users.value.filter(user => user.id !== event.id);
  console.log('Removed user:', event);
};


onMounted(() => {
  // Fetch initial data if needed
  // For example, you can fetch existing household data here
  console.log('Fetching initial data...');
  getCurrentUserHousehold()
    .then(async (householdResponse) => {
      const household = householdResponse.data;
      if (household) {
        householdId.value = household.id;
        if(household.adminId !== getUserId()) {
          console.error('household admin ID, ' + household.adminId + ' does not match current user ID, ' + getUserId());
          errorMessage.value = 'Du har ikke tilgang til å redigere denne husstanden.';
          return;
        }
        householdName.value = household.name;
        if (household.location.latitude && household.location.longitude) {
          address.value = await getLocationByCoordinates(household.location.latitude, household.location.longitude);
        }
        if (household.meetingPoint.latitude && household.meetingPoint.longitude) {
          meetingPoint.value = await getLocationByCoordinates(household.meetingPoint.latitude, household.meetingPoint.longitude);
        }


        members.value = await getHouseholdMembers(household.id);
        console.log('Members:', members.value);
        users.value = await getHouseholdUsers(household.id);
      }
    })
    .catch((error) => {
      console.error('Error fetching household data:', error);
    });

});
</script>

<template>
  <div class="register-container">
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>

    <!-- Error message display -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>
      <div class="form-columns">
        <div class="column">
          <form @submit.prevent="handleSave">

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
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ editButton }}</button>
        </div>
      </form>

      </div>

        <div class="column">
          <AddMember :members="members"/>
        </div>

        <div class="column">
          <UsersList :users="users" @removedUser="(event) => handleRemovedUser(event)" />
        </div>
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
