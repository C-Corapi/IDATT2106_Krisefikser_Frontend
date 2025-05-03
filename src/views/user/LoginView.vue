<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router';
import FormInput from '@/components/common/FormInput.vue';
import VerificationModal from '@/components/user/VerificationModal.vue'
import { login } from '@/api/authentication.ts';
import { apiClient } from '@/api/apiClient.ts'
import { getCurrentUser } from '@/api/user.ts'
import AlertModal from '@/components/common/AlertModal.vue';
import { validateEmail } from '@/api/util/inputValidation.ts';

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
const showVerificationModal = ref(false);

//Lockout state
const failedAttempts = ref(0);
const lockUntil = ref<Date | null>(null);
const remainingTime = ref('');
let interval: number | undefined;

// Modal visibility state
const showModal = ref(false);

const validatePassword = (password: string): boolean => /^[a-zA-Z0-9@#$!%^&*\-_]{8,40}$/.test(password);

watch(password, (newValue) => {
  isPasswordValid.value = validatePassword(newValue);
});

watch(email, (newValue) => {
  isEmailValid.value = validateEmail(newValue);
});

const routeToRegistration = () => {
  router.push({ path: 'register' });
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
    await login(email.value, password.value);
    errorMessage.value = '';
    failedAttempts.value = 0;
    lockUntil.value = null;
    localStorage.removeItem('lockUntil');
    localStorage.removeItem('failedAttempts');

    const user = await getCurrentUser();
    role.value = user.role;

    if (role.value === 'ADMIN') {
      await apiClient.post(`/auth/send-verification/${email.value}`);
      showVerificationModal.value = true;
    } else {
      await router.push({ path: 'profile' });
    }

  } catch (error) {
    failedAttempts.value++;
    localStorage.setItem('failedAttempts', failedAttempts.value.toString());

    if (failedAttempts.value >= 5) {
      lockUntil.value = new Date(Date.now() + 10 * 60 * 1000); // 10 min lock
      localStorage.setItem('lockUntil', lockUntil.value.toISOString());
      startCountdown();
    } else {
      errorMessage.value = `Feil e-post eller passord. Du har ${5 - failedAttempts.value} forsøk igjen.`;
    }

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

            <AlertModal
              v-if="showModal"
              title="Glemt passord?"
              :description="'Skriv inn e-posten din for å tilbakestille passordet ditt.'"
              :inputTitle="'E-post'"
              :inputPlaceholder="'Skriv inn e-posten din'"
              :confirmText="'Tilbakestill passord'"
              :closeText="'Lukk'"
              :visible="showModal"
              @close="showModal = false"

              />
            <button type="button" @click="showModal = true" class="forgottenPassword">
              {{ forgotPassword }}
            </button>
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
    <VerificationModal
      v-if="showVerificationModal"
      :email="email"
      @close="showVerificationModal = false"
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

</style>
