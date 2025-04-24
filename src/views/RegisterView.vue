<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/FormInput.vue';
  import { register } from '@/api/authentication';
  import type { RegisterRequest } from '@/types/dto/RegisterRequest';


  const title = 'Sign Up';
  const description = 'Please enter required information to sign up.';
  const firstNameText = 'First Name';
  const firstNamePlaceholder = 'Enter your first name';

  const lastNameText = 'Last Name';
  const lastNamePlaceholder = 'Enter your last name';

  const emailText = 'Email';
  const emailPlaceholder = 'Enter your email';

  const passwordText = 'Password';
  const passwordPlaceholder = 'Enter your password';

  const repeatPasswordText = 'Confirm Password';
  const repeatPasswordPlaceholder = 'Re-enter your password to confirm';

  const registerButton = 'Register';

  const newUser = 'Already have an account?';
  const goToLogin = 'Sign In';

  const router = useRouter();

  const errorMessage = ref('');
  const firstName = ref('');
  const lastName = ref('');
  const email = ref('');
  const password = ref('');
  const repeatPassword = ref('');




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


  const routeToLogin = () => {
    // Replace with your desired navigation logic
    router.push({ path: 'login' }); // Assuming you have a route named 'Register'
    console.log('Navigating to login page...');
  };

  const validateFirstName = (firstName: string): boolean => /^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(firstName.trim());
  const validateLastName = (lastName: string): boolean => /^[a-zA-Z]+(?:[-' ]?[a-zA-Z]+)*$/.test(lastName.trim());
  const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length >= 6 && email.length <= 40;
  const validatePassword = (password: string) => { passwordRequirements.value = [
      { text: 'At least 8 characters', isValid: password.length >= 8 },
      { text: 'At most 20 characters', isValid: password.length <= 20 },
      { text: 'Contains at least one lowercase letter', isValid: /[a-z]/.test(password) },
      { text: 'Contains at least one number', isValid: /[0-9]/.test(password) }
    ];
  };
  const validateRepeatPassword = (password: string, repeatPassword: string): boolean => password === repeatPassword;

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



  const handleRegister = async () => {
  try {
    console.log('Validation states:', {
        isFirstNameValid: isFirstNameValid.value,
        isLastNameValid: isLastNameValid.value,
        isEmailValid: isEmailValid.value,
        isPasswordValid: isPasswordValid.value,
        isRepeatPasswordValid: isRepeatPasswordValid.value,
      });

    if (!isFirstNameValid.value || !isLastNameValid.value || !isEmailValid.value || !isPasswordValid.value || !isRepeatPasswordValid.value) {
      errorMessage.value = 'Please fill in all fields correctly.';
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
    router.push({ path: 'home'});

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
      type="password"
      @update:model-value="(value) => (password = value)"
    />
    <!-- Display password requirements -->
    <ul class="requirements">
      <li
        v-for="(requirement, index) in passwordRequirements"
        :key="index"
        :class="{ valid: requirement.isValid, invalid: !requirement.isValid }"
      >
        {{ requirement.text }}
      </li>
    </ul>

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

.requirements {
  list-style: none;
  padding: 0;
  margin: 10px 0;
  font-size: 0.9rem;
}

.requirements li {
  margin: 5px 0;
}

.requirements li.valid {
  color: green;
}

.requirements li.invalid {
  color: red;
}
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
