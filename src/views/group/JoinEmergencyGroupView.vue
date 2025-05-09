

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref, watch } from 'vue'
import FormInput from '@/components/common/FormInput.vue'
import { joinEmergencyGroup } from '@/api/emergencyGroup'

const title = 'Bli med i beredskapsgruppe';
const description = 'Vennligst skriv inn invitasjonskoden for å sende forespørsel til beredskapsgruppen.';
const inviteCodeText = 'Invitasjonskode';
const inviteCodePlaceholder = 'Skriv inn invitasjonskoden din';

const joinGroupButton = 'Bli med i beredskapsgruppe';

const wantToCreate = 'Vil du opprette en ny beredskapsgruppe?';
const goToCreate = 'Lag ny beredskapsgruppe her';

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
  router.push({ path: 'create-group' }); // Assuming you have a route named 'Register'
  console.log('Navigating to create group page...');
};

const handleInviteCode = async () => {
  try {
    console.log('Validation states:', {
      isInviteCodeValid: isInviteCodeValid.value,
    });
    await joinEmergencyGroup(inviteCode.value);
    errorMessage.value = '';
    router.push({ path: '/household' }); //todo: change to group
  } catch (error) {
    if (error instanceof Error && error.message === 'Household is already part of the group!') {
      console.error('Household is already part of the group:', error);
      errorMessage.value = 'Husstanden er allerede med i beredskapsgruppen.';
    } else {
      console.error('Joining failed:', error);
      errorMessage.value = 'Feilet å bli med i beredskapsgruppen. Vennligst sjekk invitasjonskoden din.';
    }
  }
};
</script>

<template>
  <main>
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
            <button type="submit" :style="{ marginTop: '50px' }">{{ joinGroupButton }}</button>
          </div>
        </form>
      </div>
      <div class="card">
        <h2>{{ wantToCreate }}</h2>
        <button class="register" @click="routeToCreate">{{ goToCreate }}</button>
      </div>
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
  text-align: center;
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
  border-radius: 4px;
  padding: 10px 15px;
  margin: 10px 0;
  width: 80%;
  text-align: center;
  font-weight: 500;
}

h2 {
  color: var( --color-text-in-button);
}

</style>

