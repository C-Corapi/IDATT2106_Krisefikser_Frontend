<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
  import { register } from '@/api/authentication.ts';
  import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts';
  import PrivacyAgreementModal from '@/components/common/PrivacyAgreementModal.vue';

  const title = 'Opprett bruker';
  const description = 'Vennligst oppgi nødvendig informasjon for å registrere deg.';
  const firstNameText = 'Fornavn';
  const firstNamePlaceholder = 'Skriv inn fornavnet ditt';

  const lastNameText = 'Etternavn';
  const lastNamePlaceholder = 'Skriv inn etternavnet ditt';

  const emailText = 'E-post';
  const emailPlaceholder = 'Skriv inn e-posten din';

  const passwordText = 'Passord';
  const passwordPlaceholder = 'Skriv inn passordet ditt';

  const repeatPasswordText = 'Bekreft passord';
  const repeatPasswordPlaceholder = 'Gjenta passord for å bekrefte';

  const registerButton = 'Registrer';

  const newUser = 'Har du allerede en konto?';
  const goToLogin = 'Logg inn her';

  const router = useRouter();

  const errorMessage = ref('');
  const firstName = ref('');
  const lastName = ref('');
  const email = ref('');
  const password = ref('');
  const repeatPassword = ref('');
  const privacyAgreement = ref(false);




  const isFirstNameValid = ref<boolean | undefined>(undefined);
  const isLastNameValid = ref<boolean | undefined>(undefined);
  const isPasswordValid = ref<boolean | undefined>(undefined);
  const isEmailValid = ref<boolean | undefined>(undefined);
  const isRepeatPasswordValid = ref<boolean | undefined>(undefined);
  const passwordRequirements = ref([
    { text: '', isValid: false },
    { text: '', isValid: false },
    { text: '', isValid: false },
    { text: '', isValid: false }
  ]);
  const isPrivacyAgreementValid = ref<boolean | undefined>(undefined);
  const showPrivacyModal = ref(false);



  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const validateFirstName = (firstName: string): boolean => /^[a-zæøåA-ZÆØÅ]+(?: [a-zæøåA-ZÆØÅ]+)*$/.test(firstName.trim());
  const validateLastName = (lastName: string): boolean => /^[a-zæøåA-ZÆØÅ]+(?:[-' ]?[a-zæøåA-ZÆØÅ]+)*$/.test(lastName.trim());
  const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length >= 6 && email.length <= 40;
  const validatePassword = (password: string) => {
    passwordRequirements.value = [
      { text: 'Minst 8 tegn', isValid: password.length >= 8 },
      { text: 'Maksimalt 20 tegn', isValid: password.length <= 20 },
      { text: 'Inneholder minst én liten bokstav', isValid: /[a-z]/.test(password) },
      { text: 'Inneholder minst ett tall', isValid: /[0-9]/.test(password) }
    ];
  };
  const validateRepeatPassword = (password: string, repeatPassword: string): boolean => password === repeatPassword;
  const validatePrivacyAgreement = (value: boolean): boolean => value;

  // Watchers for dynamic validation
watch(firstName, (newValue) => {
  isFirstNameValid.value = validateFirstName(newValue);
});

watch(lastName, (newValue) => {
  isLastNameValid.value = validateLastName(newValue);
});

watch(email, (newValue) => {
  isEmailValid.value = validateEmail(newValue);
});

// Watcher for password input
watch(password, (newValue) => {
  validatePassword(newValue);
  isPasswordValid.value = passwordRequirements.value.every((req) => req.isValid);
});

watch(repeatPassword, (newValue) => {
  isRepeatPasswordValid.value = validateRepeatPassword(password.value, newValue);
});

watch(privacyAgreement, (value) => {
    isPrivacyAgreementValid.value = validatePrivacyAgreement(value);
  });



  const handleRegister = async () => {
  try {
    console.log('Validation states:', {
        isFirstNameValid: isFirstNameValid.value,
        isLastNameValid: isLastNameValid.value,
        isEmailValid: isEmailValid.value,
        isPasswordValid: isPasswordValid.value,
        isRepeatPasswordValid: isRepeatPasswordValid.value,
        isPrivacyAgreementValid: isPrivacyAgreementValid.value,
      });

    if (!isFirstNameValid.value || !isLastNameValid.value || !isEmailValid.value || !isPasswordValid.value || !isRepeatPasswordValid.value) {
      errorMessage.value = 'Vennligst fyll inn de nødvendige feltene.';
       isPrivacyAgreementValid.value = false;
      return;
    }

    const registerRequest: RegisterRequest = {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      password: password.value,
    };

    await register(registerRequest);
    errorMessage.value = '';
    router.push({ path: '/'});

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
      <div class="form-columns">
        <div class="column">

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

          <FormInput
            id="email"
            :label="emailText"
            :model-value="email"
            :placeholder="emailPlaceholder"
            :required="true"
            :is-valid="isEmailValid"
            @update:model-value="(value) => (email = value)"
          />


          <FormInput
            id="password"
            :label="passwordText"
            :model-value="password"
            :placeholder="passwordPlaceholder"
            :required="true"
            :is-valid="isPasswordValid"
            :requirements="passwordRequirements"
            type="password"
            @update:model-value="(value) => (password = value)"
          />

          <FormInput
            id="repeatPassword"
            :label="repeatPasswordText"
            :model-value="repeatPassword"
            :placeholder="repeatPasswordPlaceholder"
            :required="true"
            :is-valid="isRepeatPasswordValid"
            type="password"
            @update:model-value="(value) => (repeatPassword = value)"
          />
          <PrivacyAgreementModal v-if="showPrivacyModal" @close="showPrivacyModal = false" />
          <div class="privacy-agreement">
          <input type="checkbox" id="privacyAgreement" v-model="privacyAgreement"/>
          <label for="privacyAgreement" @click.prevent="showPrivacyModal = true">
          Godkjenn personvernerklæring
          </label>
          </div>
          <p v-if="isPrivacyAgreementValid === false" class="privacy-error">
          Du må godkjenne personvernerklæringen for å registere en bruker.
          </p>
          </div>
        </div>
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ registerButton }}</button>
        </div>
    </form>
    <div class="card">
      <h3>{{ newUser }}</h3>
      <button class="register" @click="routeToLogin">{{ goToLogin }}</button>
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
  border: none;
  border-radius: 10px;
  padding: 10px;
  font-size: 16px;
}

input:not([type="checkbox"]) {
  width: 25vw;
  height: 4vh;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

label {
  margin: 10px;
}

/* Added error message styling */
.error-message {
  width: 100%;
  text-align: center;
  font-weight: 500;
  color: red;
}

.privacy-agreement {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 25vw;
  text-decoration: underline;
}

.privacy-error {
  color: #e3342f;
  font-size: 0.85rem;
  margin-top: 0.3rem;
  margin-left: 0.5rem;
  text-align: left;
}

.input-container input[type="checkbox"] {
  transform: scale(1.4);
  accent-color: var(--color-orange);
  cursor: pointer;
  margin-top: 0.3rem;
  margin-bottom: 0.3rem;
  margin-right: 0.5rem;
}

</style>
