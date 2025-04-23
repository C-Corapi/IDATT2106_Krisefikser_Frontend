<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';


  const title = 'Sign Up';
  const description = 'Please enter your credentials to sign in.';
  const usernameText = 'Username';
  const usernamePlaceholder = 'Enter your username';

  const passwordText = 'Password';
  const passwordPlaceholder = 'Enter your password';

  const confirmPasswordText = 'Confirm Password';
  const confirmPasswordPlaceholder = 'Re-enter your password to confirm';

  const registerButton = 'Register';

  const newUser = 'Already have an account?';
  const goToLogin = 'Sign In';

  const router = useRouter();

  const errorMessage = ref('');
  const username = ref('');
  const password = ref('');
  const token = ref<string | null>(null);


  const isUsernameValid = ref<boolean | undefined>(undefined);
  const isPasswordValid = ref<boolean | undefined>(undefined);

  const validateUsername = (username: string): boolean => /^[a-zA-Z0-9._-]{3,20}$/.test(username);
  const validatePassword = (password: string): boolean => /^[a-zA-Z0-9]{8,20}$/.test(password);
  watch(password, (newValue) => {
    isPasswordValid.value = validatePassword(newValue);
  });

  watch(username, (newValue) => {
    isUsernameValid.value = validateUsername(newValue);
  });

  const routeToRegistration = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const authService = {
    login: async (username: string, password: string) => {
      // Simulate an API call
      return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
          if (username === 'test' && password === 'password') {
            resolve('mock-jwt-token');
          } else {
            reject(new Error('Invalid credentials'));
          }
        }, 1000);
      });
    },
  };


  const handleLogin = async () => {
    try {
      const response = await authService.login(username.value, password.value);
      token.value = response ?? null; // Save the JWT token or assign null if undefined
      console.log('Login successful, token:', token.value);
      errorMessage.value = '';
      // Redirect the user or store the token in sessionStorage/sessionStorage
      if (token.value) {
        sessionStorage.setItem('jwt', token.value);
        await router.push({ path: '/' }); // Redirect to the home page or any other page
      }
    } catch (error) {
      console.error('Login failed:', error);
      errorMessage.value = 'Invalid username or password';
    }
  };


</script>

<template>
  <div class="login_component">
    <div class="header">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </div>

    <!-- Error message display -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>
    <div>
      <form @submit.prevent="handleLogin">
          <FormInput
            id="username"
            :label="usernameText"
            :model-value="username"
            :placeholder="usernamePlaceholder"
            :required="true"
            :is-valid="isUsernameValid"
            @update:model-value="(value: string) => (username = value)"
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
          <div>
            <button type="submit" :style="{ marginTop: '50px' }">{{ registerButton }}</button>
          </div>
      </form>
    </div>
    <div class="registerContainer">
      <h3>{{ newUser }}</h3>
      <button class="register" @click="routeToRegistration">{{ goToLogin }}</button>
    </div>
    </div>
</template>

<style scoped>
.login_component {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100vw;
  height: 100vh;
}

.registerContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #E1F1F1;
  margin-top: 50px;
  border-radius: 10px;
  padding-left: 10px;
  padding-right: 10px;
  padding-bottom: 20px;
  color: black;
}

h3 {
  margin-top: 20px;
  font-size: 24px;
}

.text_field {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  color: #181818;
}

#phone_number {
  width: 15vw;
}

form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

input {
  background-color: #E1F1F1;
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

h1 {
  color: black;
  font-size: 64px;
  margin-bottom: 20px;
}

button {
  width: 300px;
  height: 50px;
  background-color: #000000;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 18px;
  margin-top: 20px;
}

button:hover {
  background-color: #000000;
  color: rgba(255, 255, 255, 0.8);
}

label {
  margin-left: 0;
}
</style>
