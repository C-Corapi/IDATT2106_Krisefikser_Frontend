<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';
  import { login } from '@/api/authentication';


  const title = 'Logg inn';
  const description = 'Vennligst skriv inn påkrevde opplysninger for å logge inn.';
  const emailText = 'E-post';
  const emailPlaceholder = 'Skriv inn e-posten din';

  const passwordText = 'Passord';
  const passwordPlaceholder = 'Skriv inn passordet ditt';

  const forgotPassord = 'Glemt passord?';

  const loginButton = 'Logg inn';

  const newUser = 'Ny bruker?';
  const goToRegister = 'Registrer deg her';

  const router = useRouter();

  const errorMessage = ref('');
  const email = ref('');
  const password = ref('');


  const isEmailValid = ref<boolean | undefined>(undefined);
  const isPasswordValid = ref<boolean | undefined>(undefined);

  const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length >= 6 && email.length <= 40;
  const validatePassword = (password: string): boolean => /^[a-zA-Z0-9@#$!%^&*\-_]{8,20}$/.test(password);

  watch(password, (newValue) => {
    isPasswordValid.value = validatePassword(newValue);
  });

  watch(email, (newValue) => {
    isEmailValid.value = validateEmail(newValue);
  });

  const routeToRegistration = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'register' }); // Assuming you have a route named 'Register'
    console.log('Navigating to registration page...');
  };


  const handleLogin = async () => {
    try {
      await login(email.value, password.value);
      errorMessage.value = '';
      router.push({ path: '/' });
    } catch (error) {
      console.error('Login failed:', error);
      errorMessage.value = 'Invalid email or password';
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

            <RouterLink to="/forgot-password" class="forgottenPassword">
              {{ forgotPassord }}
            </RouterLink>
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
