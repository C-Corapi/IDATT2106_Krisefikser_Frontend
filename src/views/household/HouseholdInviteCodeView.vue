<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FormInput from '@/components/common/FormInput.vue';
import { joinHousehold } from '@/api/apiHousehold.ts';


  const title = 'Bli med i husstand';
  const description = 'Vennligst skriv inn invitasjonskoden for å sende forespørsel til husstanden.';
  const inviteCodeText = 'Invitasjonskode';
  const inviteCodePlaceholder = 'Skriv inn invitasjonskoden din';



  const joinHouseholdButton = 'Bli med i husstand';

  const wantToCreate = 'Vil du opprette en ny husstand?';
  const goToCreate = 'Lag ny husstand her';

  const router = useRouter();

  const errorMessage = ref('');
  const inviteCode = ref('');


  const isInviteCodeValid = ref<boolean | undefined>(undefined);

  const validateInviteCode = (email: string): boolean => /^([0-9]+\s)?[A-Za-zøæåØÆÅ0-9\s,.'-]+$/.test(email);




  watch(inviteCode, (newValue) => {
    isInviteCodeValid.value = validateInviteCode(newValue);
  });

  const routeToCreate = () => {
    // Replace with your desired navigation logic
    router.push({ path: '/create-household' }); // Assuming you have a route named 'Register'
    console.log('Navigating to houshold page...');
  };


  const handleInviteCode = async () => {
    try {
      await joinHousehold(inviteCode.value);
      errorMessage.value = '';
      router.push({ path: '/household' });
    } catch (error) {
      console.error('Joining failed:', error);
      errorMessage.value = 'Feilet å bli med i husstanden. Vennligst sjekk invitasjonskoden din.';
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
      <form @submit.prevent="handleInviteCode">
        <div class="form-columns">
          <div class="column">
            <FormInput
              id="inviteCode"
              :label="inviteCodeText"
              :model-value="inviteCode"
              :placeholder="inviteCodePlaceholder"
              :required="true"
              :is-valid="isInviteCodeValid"
              @update:model-value="(value) => (inviteCode = value)"
            />
          </div>
        </div>
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ joinHouseholdButton }}</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h3>{{ wantToCreate }}</h3>
      <button class="register" @click="routeToCreate">{{ goToCreate }}</button>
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
