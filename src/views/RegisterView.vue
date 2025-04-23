<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';


  const title = 'Sign Up';
  const description = 'Please enter your credentials to sign in.';
  const usernameText = 'Username';
  const usernamePlaceholder = 'Enter your username';

  const emailText = 'Email';
  const emailPlaceholder = 'Enter your email';

  const phoneText = 'Phone Number';
  const phonePlaceholder = 'Enter your phone number';

  const passwordText = 'Password';
  const passwordPlaceholder = 'Enter your password';

  const repeatPasswordText = 'Confirm Password';
  const repeatPasswordPlaceholder = 'Re-enter your password to confirm';

  const registerButton = 'Register';

  const newUser = 'Already have an account?';
  const goToLogin = 'Sign In';

  const router = useRouter();

  const errorMessage = ref('');
  const username = ref('');
  const email = ref('');
  const phone_number = ref('');
  const password = ref('');
  const repeatPassword = ref('');
  const ROLE = 'user';




  const isUsernameValid = ref<boolean | undefined>(undefined);
  const isPasswordValid = ref<boolean | undefined>(undefined);
  const isEmailValid = ref<boolean | undefined>(undefined);
  const isPhoneNumberValid = ref<boolean | undefined>(undefined);
  const isRepeatPasswordValid = ref<boolean | undefined>(undefined);


  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const validateUsername = (username: string): boolean => /^[a-zA-Z0-9._-]{3,30}$/.test(username);
  const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length >= 6 && email.length <= 40;
  const validatePhoneNumber = (phone: string): boolean => /^\d{8,10}$/.test(phone);
  const validatePassword = (password: string): boolean => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/.test(password);
  const validateRepeatPassword = (password: string, repeatPassword: string): boolean => password === repeatPassword;

// Watchers for dynamic validation
watch(username, (newValue) => {
  isUsernameValid.value = validateUsername(newValue);
});

watch(email, (newValue) => {
  isEmailValid.value = validateEmail(newValue);
});

watch(phone_number, (newValue) => {
  isPhoneNumberValid.value = validatePhoneNumber(newValue);
});
watch(password, (newValue) => {
  isPasswordValid.value = validatePassword(newValue);
  isRepeatPasswordValid.value = validateRepeatPassword(newValue, repeatPassword.value);
});

watch(repeatPassword, (newValue) => {
  isRepeatPasswordValid.value = validateRepeatPassword(password.value, newValue);
});

  const authService = {
    register: async (username: string, email: string, phone_number: number, password: string, role: string, token: string) => {
      // Simulate an API call
      return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
          if (username && email && phone_number && password && role) {
            resolve('mock-jwt-token');
          } else {
            reject(new Error('Invalid credentials'));
          }
        }, 1000);
      });
    },
  };


  const handleRegister = async () => {
  try {
    console.log('Validation states:', {
        isUsernameValid: isUsernameValid.value,
        isEmailValid: isEmailValid.value,
        isPhoneNumberValid: isPhoneNumberValid.value,
        isPasswordValid: isPasswordValid.value,
        isRepeatPasswordValid: isRepeatPasswordValid.value,
      });

    if (!isUsernameValid.value || !isEmailValid.value || !isPhoneNumberValid.value || !isPasswordValid.value || !isRepeatPasswordValid.value) {
      errorMessage.value = 'Please fill in all fields correctly.';

      return;
    }

    const response = await authService.register(username.value, email.value, Number(phone_number.value), password.value, ROLE, '');
    if (response) {
      console.log('Registration successful:', response);
      errorMessage.value = '';
      sessionStorage.setItem('jwt', response);
      await router.push('/');
    } else {
      errorMessage.value = 'Registration failed';
    }
  } catch (error) {
    console.error('Error during registration:', error);
    errorMessage.value = 'Registration failed';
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
      id="username"
      :label="usernameText"
      :model-value="username"
      :placeholder="usernamePlaceholder"
      :required="true"
      :is-valid="isUsernameValid"
      @update:model-value="(value) => (username = value)"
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
      id="phone_number"
      :label="phoneText"
      :model-value="phone_number"
      :placeholder="phonePlaceholder"
      :required="true"
      :is-valid="isPhoneNumberValid"
      @update:model-value="(value) => (phone_number = value)"
    />

    <FormInput
      id="password"
      :label="passwordText"
      :model-value="password"
      :placeholder="passwordPlaceholder"
      :required="true"
      :is-valid="isPasswordValid"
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

form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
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
