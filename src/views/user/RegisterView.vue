<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
  import { register } from '@/api/authentication.ts';
  import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts';
  import PrivacyAgreementModal from '@/components/user/PrivacyAgreementModal.vue';
  import { verifyCode } from '@/api/authentication.ts';
  import { sendEmailVerification} from '@/api/email'
  import type { AxiosError } from 'axios';
  import AlertModal from '@/components/common/AlertModal.vue';
  import {
    validateCodeFormat,
    validateEmail,
    validatePassword,
    validateName,
    validateRepeatPassword } from '@/util/inputValidation.ts';
import authService from '@/services/authService';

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

  const registerRequest = ref<RegisterRequest>({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const repeatPassword = ref('');
  const privacyAgreement = ref(false);
  const isSubmitting = ref(false);
  const isRequestSent = ref(false);


  // Modal visibility state
  const verificationModalTitle = ref('Verifiser eposten din for å fullføre registrering av brukeren din');
  const verificationModalDescription = ref('Skriv inn e-posten din for å motta en verifikasjonskode.');
  const verificationModalInputLabel = ref('E-post');
  const verificationModalInputPlaceholder = ref('Skriv inn e-posten din');
  const verificationModalConfirmText = ref('Bekreft epost');
  const verificationModalCloseText = ref('Lukk');

  const showPrivacyModal = ref(false);
  const showVerificationModal = ref(false);



  const routeToLogin = () => {
    router.push({ path: '/login' });
    console.log('Navigating to login page...');
  };


  const openVerificationModal = () => {
    verificationModalTitle.value = 'Verifiser e-post';
    verificationModalDescription.value = 'Skriv inn koden du har mottatt på e-post for å verifisere deg.';
    verificationModalInputLabel.value = 'Kode';
    verificationModalInputPlaceholder.value = 'Skriv inn koden din';
    verificationModalConfirmText.value = 'Verifiser';
    verificationModalCloseText.value = 'Lukk';
    showVerificationModal.value = true;
    isRequestSent.value = false;
    isSubmitting.value = false;
  };

  const handleUserVerification = async (code: string) => {
    console.log('Verifying user code:', code);
    if (!code) {
      errorMessage.value = 'Koden er ugyldig.';
      return;
    }
    try {
      isSubmitting.value = true;
      const response = await verifyCode(registerRequest.value.email, code);
      if (response && registerRequest.value) {
        errorMessage.value = '';
        await authService.authRegister(registerRequest.value);
        router.push('/profile');
      } else {
        errorMessage.value = 'Ugyldig kode.';
      }
    } catch (error: any) {
      errorMessage.value = error.message || 'Verifisering feilet.';
      console.error('Registration failed:', error);
    }
  };

  const handleRegister = async () => {
    if(registerRequest.value) {
      try {

        const validationStates = {
            isFirstNameValid: validateName(registerRequest.value.firstName),
            isLastNameValid: validateName(registerRequest.value.lastName),
            isEmailValid: validateEmail(registerRequest.value.email),
            isPasswordValid: validatePassword(registerRequest.value.password),
            isRepeatPasswordValid: validateRepeatPassword(
              registerRequest.value.password,
              repeatPassword.value
            ),
          }
        console.log('Validation states:', );

        if (!validationStates.isFirstNameValid || !validationStates.isLastNameValid || !validationStates.isEmailValid || !validationStates.isPasswordValid || !validationStates.isRepeatPasswordValid) {
          errorMessage.value = 'Vennligst fyll inn de nødvendige feltene.';
          privacyAgreement.value = false;
          return;
        }
        await sendEmailVerification(registerRequest.value.email);
        openVerificationModal();

      } catch (error) {
        console.error('Error during registration:', error);
        errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.';
      }
    }
  };


</script>

<template>
  <main>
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
              :model-value="registerRequest.firstName"
              :placeholder="firstNamePlaceholder"
              :required="true"
              :is-valid="validateName(registerRequest.firstName)"
              @update:model-value="(value) => registerRequest.firstName = value"
            />

            <FormInput
              id="last_name"
              :label="lastNameText"
              :model-value="registerRequest.lastName"
              :placeholder="lastNamePlaceholder"
              :required="true"
              :is-valid="validateName(registerRequest.lastName)"
              @update:model-value="(value) => registerRequest.lastName = value"
            />

            <FormInput
              id="email"
              :label="emailText"
              :model-value="registerRequest.email"
              :placeholder="emailPlaceholder"
              :required="true"
              :is-valid="validateEmail(registerRequest.email)"
              @update:model-value="(value) => registerRequest.email = value"
            />

            <FormInput
              id="password"
              :label="passwordText"
              :model-value="registerRequest.password"
              :placeholder="passwordPlaceholder"
              :required="true"
              :is-valid="registerRequest ? validatePassword(registerRequest.password).every(
              (valid) => valid.isValid
            ) : undefined"
              :requirements="validatePassword(registerRequest.password)"
              type="password"
              @update:model-value="(value) => registerRequest.password = value"
            />

            <FormInput
              id="repeatPassword"
              :label="repeatPasswordText"
              :model-value="repeatPassword"
              :placeholder="repeatPasswordPlaceholder"
              :required="true"
              :is-valid="validateRepeatPassword(
              registerRequest.password,
              repeatPassword
            )"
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
            <p v-if="privacyAgreement === false" class="privacy-error">
              Du må godkjenne personvernerklæringen for å registere en bruker.
            </p>
          </div>
        </div>
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ registerButton }}</button>
        </div>
      </form>
      <div class="card">
        <h2>{{ newUser }}</h2>
        <button class="register" @click="routeToLogin">{{ goToLogin }}</button>
      </div>
      <AlertModal
        v-if="showVerificationModal"
        :title="verificationModalTitle"
        :description="verificationModalDescription"
        :input-label="verificationModalInputLabel"
        :input-placeholder="verificationModalInputPlaceholder"
        :input-validation=" validateCodeFormat "
        :is-submitting="isSubmitting"
        :confirmText="verificationModalConfirmText"
        :closeText="verificationModalCloseText"
        :visible="showVerificationModal"
        @close="showVerificationModal = false"
        @confirm="handleUserVerification"
      />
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

h2 {
  color: var( --color-text-in-button);
}

/* Added error message styling */
.error-message {
  width: 100%;
  text-align: center;
  font-weight: bold;
  color: var(--color-danger);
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
  color: var(--color-danger);
  margin-top: 0.3rem;
  margin-left: 0.5rem;
  text-align: left;
  font-weight: bold;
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
