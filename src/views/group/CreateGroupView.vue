<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';


  const title = 'Opprett husstand';
  const description = 'Vennligst oppgi nødvendig informasjon for å opprette husstand.';

  const householddNameText = 'Navn på husstand';
  const householdNamePlaceholder = 'Skriv inn husstandens navn';

  const addressText = 'Adresse';
  const addressPlaceholder = 'Skriv inn adressen din';



  const createButton = 'Opprett husstand';

  const joinExistingText = 'Ønsker du å bli med i en eksisterende husstand?';
  const joinExistingButton = 'Bli med i husstand med invitasjonskode';

  const router = useRouter();

  const errorMessage = ref('');
  const householdName = ref('');
  const address = ref('');





  const isHouseholdNameValid = ref<boolean | undefined>(undefined);
  const isAddressValid = ref<boolean | undefined>(undefined);



  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: '/login' }); // Assuming you have a route named 'Register'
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




  const handleRegister = async () => {
  try {
    console.log('Validation states:', {
        isHouseholdNameValid: isHouseholdNameValid.value,
        isAddressValid: isAddressValid.value,
      });

    if (!isHouseholdNameValid.value || !isAddressValid.value) {
      errorMessage.value = 'Vennligs fyll inn de nødvendige feltene.';
      return;
    }

    errorMessage.value = '';
    router.push({ path: '/storage'});

  } catch (error) {
    console.error('Error during registration:', error);
    errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.';
  }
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
    <form @submit.prevent="handleRegister">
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

        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ createButton }}</button>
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


.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
  border-radius: 10px;
  padding-left: 10px;
  padding-right: 10px;
  padding-bottom: 20px;
}

h3 {
  margin-top: 20px;
  font-size: 24px;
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
