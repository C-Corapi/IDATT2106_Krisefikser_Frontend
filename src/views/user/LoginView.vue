<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router';
import FormInput from '@/components/common/FormInput.vue';
import VerificationModal from '@/components/user/VerificationModal.vue'
import { login, verifyAdminCode } from '@/api/authentication.ts';
import { apiClient } from '@/api/apiClient.ts'
import { getCurrentUser } from '@/api/user.ts'
import AlertModal from '@/components/common/AlertModal.vue';
import { validateCodeFormat, validateEmail } from '@/api/util/inputValidation.ts';
import { requestResetPasswordLink } from '@/api/apiEmail';

//Labels
const title = 'Logg inn';
const description = 'Vennligst skriv inn påkrevde opplysninger for å logge inn.';
const emailText = 'E-post';
const emailPlaceholder = 'Skriv inn e-posten din';
const passwordText = 'Passord';
const passwordPlaceholder = 'Skriv inn passordet ditt';
const forgotPassword = 'Glemt passord?';
const loginButton = 'Logg inn';
const newUser = 'Ny bruker?';
const goToRegister = 'Registrer deg her';

const router = useRouter();

//Form and validation state
const email = ref('');
const password = ref('');
const role = ref('');
const isEmailValid = ref<boolean>();
const isPasswordValid = ref<boolean>();
const errorMessage = ref('');
const isSubmitting = ref(false);
const isRequestSent = ref(false);

//Lockout state
const failedAttempts = ref(0);
const lockUntil = ref<Date | null>(null);
const remainingTime = ref('');
let interval: number | undefined;

// Modal visibility state
const showModal = ref(false);
const modalTitle = ref('Glemt passord?');
const modalDescription = ref('Skriv inn e-posten din for å tilbakestille passordet ditt.');
const modalInputLabel = ref('E-post');
const modalInputPlaceholder = ref('Skriv inn e-posten din');
const isAdminModal = ref(false);
const modalConfirmText = ref('Tilbakestill passord');
const modalCloseText = ref('Lukk');

const validatePassword = (password: string): boolean => /^[a-zA-Z0-9@#$!%^&*\-_]{8,40}$/.test(password);

watch(password, (newValue) => {
  isPasswordValid.value = validatePassword(newValue);
});

watch(email, (newValue) => {
  isEmailValid.value = validateEmail(newValue);
});

const routeToRegistration = () => {
  router.push({ path: '/register' });
  console.log('Navigating to registration page...');
};

const canAttemptLogin = computed(() => !lockUntil.value || new Date() > lockUntil.value);

const startCountdown = () => {
  if (!lockUntil.value) return;
  clearInterval(interval);

  interval = setInterval(() => {
    const diff = lockUntil.value!.getTime() - new Date().getTime();
    if (diff <= 0) {
      clearInterval(interval);
      lockUntil.value = null;
      failedAttempts.value = 0;
      localStorage.removeItem('lockUntil');
      localStorage.removeItem('failedAttempts');
      errorMessage.value = '';
    } else {
      const min = Math.floor(diff / 60000);
      const sec = Math.floor((diff % 60000) / 1000);
      remainingTime.value = `${min} min ${sec.toString().padStart(2, '0')} sekunder`;
      errorMessage.value = `For mange mislykkede forsøk. Prøv igjen om ${remainingTime.value}.`;
    }
  }, 1000);
};

onMounted(async () => {
  const storedLock = localStorage.getItem('lockUntil');
  const storedAttempts = localStorage.getItem('failedAttempts');

  if (storedAttempts) failedAttempts.value = parseInt(storedAttempts, 10);

  if (storedLock) {
    const date = new Date(storedLock);
    if (date > new Date()) {
      lockUntil.value = date;
      startCountdown();
    } else {
      localStorage.removeItem('lockUntil');
      localStorage.removeItem('failedAttempts');
    }
  }
});

const handleLogin = async () => {
  if (!canAttemptLogin.value) {
    startCountdown();
    return;
  }

  try {
    const response = await login(email.value, password.value);
    if (!response) {
      errorMessage.value = 'Feil e-post eller passord.';
      return;
    }
    errorMessage.value = '';
    router.push('/profile');
  } catch (error: any) {
    console.error('Error in login', error);
    if (error.response && error.response.status === 403) {
      openAdminVerificationModal();
    } else {
      errorMessage.value = "Feil e-post eller passord.";
      console.error('Login failed:', error);
    }
  }
};

const openForgotPasswordModal = () => {
  isAdminModal.value = false;
  modalTitle.value = 'Glemt passord?';
  modalDescription.value = 'Skriv inn e-posten din for å tilbakestille passordet ditt.';
  modalInputLabel.value = 'E-post';
  modalInputPlaceholder.value = 'Skriv inn e-posten din';
  modalConfirmText.value = 'Tilbakestill passord';
  modalCloseText.value = 'Lukk';
  showModal.value = true;
  isRequestSent.value = false;
  isSubmitting.value = false;
  isAdminModal.value = false;
};

const openAdminVerificationModal = () => {
  isAdminModal.value = true;
  modalTitle.value = 'Verifiser e-post';
  modalDescription.value = 'Skriv inn koden du har mottatt på e-post for å verifisere deg.';
  modalInputLabel.value = 'Kode';
  modalInputPlaceholder.value = 'Skriv inn koden din';
  modalConfirmText.value = 'Verifiser';
  modalCloseText.value = 'Lukk';
  showModal.value = true;
  isRequestSent.value = false;
  isSubmitting.value = false;
};

const handleResetPassword = async (email: string) => {
  console.log('Resetting password for email:', email);
  try {
    isSubmitting.value = true;
    await requestResetPasswordLink(email);
    errorMessage.value = '';
    isSubmitting.value = false;
    isRequestSent.value = true;
    showModal.value = false;
  } catch (error) {
    errorMessage.value = 'Tilbakestilling av passord feilet.';
    console.error('Error resetting password:', error);
  }
};

const handleConfirm = async (inputValue: string) => {

  if (isAdminModal.value) {
    console.log('Admin verification code:', inputValue);
    await handleAdminVerification(inputValue);
  } else {
    await handleResetPassword(inputValue);
  }
};

const handleAdminVerification = async (code: string) => {
  console.log('Verifying admin code:', code);
  if (!code) {
    errorMessage.value = 'Koden er ugyldig.';
    return;
  }
  try {
    isSubmitting.value = true;
    const response = await verifyAdminCode(email.value, code);
    if (response) {
      errorMessage.value = '';
      router.push('/profile');
    } else {
      errorMessage.value = 'Ugyldig kode.';
    }
  } catch (error: any) {
    errorMessage.value = 'Verifisering feilet.';
    console.error('Login failed:', error);
  }
};
</script>

<template>
  <div class="login-container">
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>

    <!-- Error message display -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>
    <div>
      <form @submit.prevent="handleLogin">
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
              type="password"
              @update:model-value="(value: string) => (password = value)"
            />

            <p @click="openForgotPasswordModal" class="forgottenPassword">
              {{ forgotPassword }}
            </p>
          </div>
        </div>
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ loginButton }}</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h3>{{ newUser }}</h3>
      <button class="register" @click="routeToRegistration">{{ goToRegister }}</button>
    </div>
      <AlertModal
        v-if="showModal"
        :title="modalTitle"
        :description="modalDescription"
        :input-label="modalInputLabel"
        :input-placeholder="modalInputPlaceholder"
        :input-validation="isAdminModal ? validateCodeFormat : validateEmail"
        :is-submitting="isSubmitting"
        :confirmText="modalConfirmText"
        :closeText="modalCloseText"
        :visible="showModal"
        @close="showModal = false"
        @confirm="handleConfirm"
      />
    </div>

</template>

<style scoped>

.login-container {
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

.forgottenPassword {
  color: var(--vt-c-blue);
  cursor: pointer;
  text-decoration: underline;
}


</style>
