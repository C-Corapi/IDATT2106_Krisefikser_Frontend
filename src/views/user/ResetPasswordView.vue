<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
  import { register } from '@/api/authentication.ts';
  import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts';
  import PrivacyAgreementModal from '@/components/common/PrivacyAgreementModal.vue';
  import {
    validateEmail,
    validatePassword,
    validateRepeatPassword } from '@/util/inputValidation';
  import { resetPassword } from '@/api/email';
  import type { ResetPasswordDto } from '@/types/dto/ResetPasswordDto';
  import AlertModal from '@/components/common/AlertModal.vue';

  const title = 'Tilbakestill passord';
  const description = 'Vennligst oppgi nytt passord for å tilbakestille det.';

  const emailText = 'E-post';
  const emailPlaceholder = 'Skriv inn e-posten din';

  const passwordText = 'Passord';
  const passwordPlaceholder = 'Skriv inn passordet ditt';

  const repeatPasswordText = 'Bekreft passord';
  const repeatPasswordPlaceholder = 'Gjenta passord for å bekrefte';

  const savePasswordButton = 'Lagre nytt passord';

  const backToLogin = 'Tilbake til innlogging?';
  const goToLogin = 'Logg inn her';

  const router = useRouter();

  const errorMessage = ref('');
  const isPasswordResetSuccessful = ref(false);
  const email = ref('');
  const password = ref('');
  const repeatPassword = ref('');
  const url = new URL(window.location.href);
  const token = url.searchParams.get('token');


  const isEmailValid = ref<boolean | undefined>(undefined);
  const isPasswordValid = ref<boolean | undefined>(undefined);
  const isRepeatPasswordValid = ref<boolean | undefined>(undefined);



  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: '/login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const validatePrivacyAgreement = (value: boolean): boolean => value;


// Watcher for password input
watch(password, (newValue) => {
  isPasswordValid.value = validatePassword(newValue).every((req) => req.isValid);
});

watch(repeatPassword, (newValue) => {
  isRepeatPasswordValid.value = validateRepeatPassword(password.value, newValue);
});

watch(email, (newValue) => {
  isEmailValid.value = validateEmail(newValue);
});




  const handleResetPassword = async () => {
  try {
    if (!isEmailValid ||!isPasswordValid.value || !isRepeatPasswordValid.value) {
      errorMessage.value = 'Vennligst fyll inn de nødvendige feltene.';
      return;
    }
    if (!token) {
      errorMessage.value = 'Token mangler. Vennligst prøv igjen.';
      return;
    }
    const resetPasswordRequest: ResetPasswordDto = {
      email: email.value,
      code: token,
      password: password.value,
    };
    await resetPassword(resetPasswordRequest);
    errorMessage.value = '';
    isPasswordResetSuccessful.value = true;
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
    <form @submit.prevent="handleResetPassword">
      <div class="form-columns">
        <div class="column">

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
            :requirements="validatePassword(password)"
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
          </div>
        </div>
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ savePasswordButton }}</button>
        </div>
    </form>
    <div class="card">
      <h3>{{ backToLogin }}</h3>
      <button class="register" @click="routeToLogin">{{ goToLogin }}</button>
    </div>

    <AlertModal
      v-if="isPasswordResetSuccessful"
      :title="'Passord oppdatert!'"
      :description="'Passordet ditt har blitt oppdatert. Du kan nå logge inn med det nye passordet.'"
      :visible="isPasswordResetSuccessful"
      closeText="Gå tilbake til innlogging"
      @close="routeToLogin"
    />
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
