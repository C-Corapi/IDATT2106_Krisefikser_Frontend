<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router';
import FormInput from '@/components/common/FormInput.vue';
import AlertModal from '@/components/common/AlertModal.vue';
import { validateCodeFormat, validateEmail, validatePasswordFormat } from '@/util/inputValidation.ts';
import { requestResetPasswordLink } from '@/api/email';
import authService from '@/services/authService';


const router = useRouter();

//Form and validation state
const email = ref('');
const password = ref('');
const errorMessage = ref('');

//Lockout state
const failedAttempts = ref(0);
const lockUntil = ref<Date | null>(null);
const remainingTime = ref('');
let interval: ReturnType<typeof setInterval> | undefined;

// Modal visibility state
const showModal = ref(false);
const modalTitle = ref('');
const modalDescription = ref('');
const modalInputLabel = ref('');
const modalInputPlaceholder = ref('');
const isAdminModal = ref(false);
const modalConfirmText = ref('');
const modalCloseText = ref('');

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


const openForgotPasswordModal = () => {
  isAdminModal.value = false;
  modalTitle.value = 'Glemt passord?';
  modalDescription.value = 'Skriv inn e-posten din for å tilbakestille passordet ditt.';
  modalInputLabel.value = 'E-post';
  modalInputPlaceholder.value = 'Skriv inn e-posten din';
  modalConfirmText.value = 'Tilbakestill passord';
  modalCloseText.value = 'Lukk';
  showModal.value = true;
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
};

// Computed property to check if inputs are valid
const isFormValid = computed(() => {
  return validateEmail(email.value) && validatePasswordFormat(password.value);
});

const modalConfirm = async (inputValue: string) => {
  if (isAdminModal.value) {
    console.log('Admin verification code:', inputValue);
    await handleAdminVerification(inputValue);
  } else {
    await handleResetPassword(inputValue);
  }
};



const handleLogin = async () => {
  if (!canAttemptLogin.value) {
    startCountdown();
    return;
  }
  try{
    await authService.authLogin(email.value, password.value, openAdminVerificationModal);
  } catch (error) {
    if (error instanceof Error && error.message === 'Invalid email or password') {
      errorMessage.value = 'Ugyldig e-post eller passord. Vennligst prøv igjen.';
    } else if (error instanceof Error && error.message === 'User is not verified') {
      errorMessage.value = 'Brukeren er ikke verifisert. Sjekk e-posten din for å bekrefte kontoen din.';
    } else {
      errorMessage.value = 'Feil under innlogging. Vennligst prøv igjen.';
    }
    return;
  }
  router.push({ path: '/profile' });
};

const handleAdminVerification = async (code: string) => {
  try {
    await authService.authAdminVerify(email.value, code);
  } catch (error) {
    if (error instanceof Error && error.message === 'Invalid verification code') {
      errorMessage.value = 'Ugyldig verifikasjonskode. Vennligst prøv igjen.';
    } else {
      errorMessage.value = 'Feil under verifisering. Vennligst prøv igjen.';
    }
    return;
  }
  router.push({ path: '/profile' });
};

const handleResetPassword = async (email: string) => {
  try {
    await authService.authResetPasswordRequest(email);
    showModal.value = false;
  }
  catch (error) {
    errorMessage.value = 'Tilbakestilling av passord feilet.';
    console.error('Error resetting password:', error);
  }
};
</script>

<template>
  <main>
    <div class="login-container">
    <h1>Logg inn</h1>
    <p>Vennligst skriv inn påkrevde opplysninger for å logge inn.</p>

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
              :label="'E-post'"
              :model-value="email"
              :placeholder="'Skriv inn e-posten din'"
              :required="true"
              :is-valid="email ? validateEmail(email) : undefined"
              @update:model-value="(value) => (email = value)"
            />

            <FormInput
              id="password"
              :label="'Passord'"
              :model-value="password"
              :placeholder="'Skriv inn passordet ditt'"
              :required="true"
              :is-valid="password ? validatePasswordFormat(password) : undefined"
              type="password"
              @update:model-value="(value: string) => (password = value)"
            />

            <p @click="openForgotPasswordModal" class="forgottenPassword">
              Glemt passord?
            </p>
          </div>
        </div>
        <div class="button-container">
          <button type="submit" :disabled="!isFormValid" :style="{ marginTop: '50px' }">Logg inn</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h2>Ny bruker?</h2>
      <button class="register" @click="routeToRegistration">Registrer deg her</button>
    </div>
    <AlertModal
      v-if="showModal"
      :title="modalTitle"
      :description="modalDescription"
      :input-label="modalInputLabel"
      :input-placeholder="modalInputPlaceholder"
      :input-validation="isAdminModal ? validateCodeFormat : validateEmail"
      :confirmText="modalConfirmText"
      :closeText="modalCloseText"
      :visible="showModal"
      @close="showModal = false"
      @confirm="modalConfirm"
    />
  </div>
  </main>
</template>

<style scoped>

.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  padding: 0 2rem;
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

h2 {
  color: var( --color-text-in-button);
}

.button-container {
  display: flex;
  justify-content: center;
  width: 100%;
  /* fluid side padding: 1rem at small sizes, up to 2rem at large sizes */
  padding: 0 clamp(1rem, 5vw, 2rem);
}

/* keep the button full‐width of its container but never exceed 16rem */
.button-container button {
  width: 100%;
  max-width: 16rem;
  /* optional: animate the width change so it feels smooth */
  transition: width 0.25s ease-in-out;
}

@media (max-width: 480px) {
  .button-container button {
    width: 100%;
  }
}
</style>
