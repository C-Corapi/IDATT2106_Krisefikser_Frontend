<script setup lang="ts">
import { ref, onMounted } from 'vue';
import FormInput from '@/components/common/FormInput.vue';
import ChangePasswordModal from '@/components/user/ChangePasswordModal.vue'
import AlertModal from '@/components/common/AlertModal.vue'
import type { UserDTO } from '@/types/dto/UserDTO.ts'
import { validateEmail, validateName } from '@/util/inputValidation.ts';
import type { UpdatePasswordDTO } from '@/types/dto/UpdatePasswordDTO';
import { useUserStore } from '@/stores/userStore';
import userService from '@/services/userService';
import AlertIcon from '@/components/icons/AlertIcon.vue'
import KeyIcon from '@/components/icons/KeyIcon.vue'
import SaveIcon from '@/components/icons/SaveIcon.vue'

const userStore = useUserStore();

const userDetails = ref<UserDTO>();

const errorMessage = ref('');
const successMessage = ref('');

const showChangePasswordModal = ref(false);
const showAlertModal = ref(false);


const openChangePasswordModal = () => {
  showChangePasswordModal.value = true;
};

const closeChangePasswordModal = () => {
  showChangePasswordModal.value = false;
};

const openAlertModal = () => {
  showAlertModal.value = true;
}

const closeAlertModal = () => {
  showAlertModal.value = false;
}

const confirmDelete = async () => {
  showAlertModal.value = false;
  await handleDeleteUser();
};

const handleUpdate = async () => {
  if (userDetails.value) {
    await userService.updateUserDetails(userDetails.value);
  } else {
    console.error('User details are undefined.');
  }
};

const handleUpdatePassword = async (payload: UpdatePasswordDTO) => {
  showChangePasswordModal.value = false;
  await userService.userUpdatePassword(payload);
};

const handleDeleteUser = async () => {
  await userService.deleteUser();
};

onMounted(() => {
  userDetails.value = userStore.getUser();
});
</script>

<template>
  <main>
    <div class="edit-profile-container">
      <h1>Rediger profil</h1>
      <p class="description">Endre informasjonen din nedenfor og trykk "Lagre endringer".</p>

      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
      <div v-if="successMessage" class="success-message">{{ successMessage }}</div>

      <form @submit.prevent="handleUpdate">
        <div class="form-columns">
          <div class="column">
            <FormInput
              id="first_name"
              :label="'Fornavn'"
              :model-value="userDetails?.firstName ?? ''"
              :placeholder="'Skriv inn fornavnet ditt'"
              :required="true"
              :is-valid="userDetails?.firstName ? validateName(userDetails?.firstName) : false"
              @update:model-value="(value) => {
                console.log('Updating first name:', value);
                if (userDetails) {
                  userDetails.firstName = value;
                }
                console.log('Updated first name:', userDetails?.firstName);

            }"
            />

            <FormInput
              id="last_name"
              :label="'Etternavn'"
              :model-value="userDetails?.lastName ?? ''"
              :placeholder="'Skriv inn etternavnet ditt'"
              :required="true"
              :is-valid="userDetails?.lastName ? validateName(userDetails?.lastName) : false"
              @update:model-value="(value) =>{
                console.log('Updating last name:', value);
                if (userDetails) {
                  userDetails.lastName = value;
                }
                console.log('Updated last name:', userDetails?.lastName);
            }"
            />

            <FormInput
              id="email"
              :label="'E-post'"
              :model-value="userDetails?.email ?? ''"
              :placeholder="'Skriv inn e-posten din'"
              :required="true"
              :is-valid="userDetails?.email ? validateEmail(userDetails?.email) : false"
              @update:model-value="(value) => {
                console.log('Updating email:', value);
                if (userDetails) {
                  userDetails.email = value;
                }
                console.log('Updated email:', userDetails?.email);
            }"
            />
          </div>
        </div>

        <div class="button-group">
          <button type="submit" class="save-button">
            <SaveIcon class="save-icon" /> Lagre endringer
          </button>
          <button type="button" class="change-password-button" @click="openChangePasswordModal">
            <KeyIcon class="key-icon" /> Endre passord
          </button>
          <button type="button" class="delete-button" @click="openAlertModal">
            <AlertIcon class="alert-icon" /> Slett konto
          </button>
        </div>

        <ChangePasswordModal
          :show="showChangePasswordModal"
          @close="closeChangePasswordModal"
          @confirm="handleUpdatePassword"
        />

        <AlertModal
          v-if="showAlertModal"
          title="Bekreft sletting"
          description="Er du sikker på at du vil slette kontoen din? Denne handlingen kan ikke angres."
          :confirmText="'Slett'"
          :closeText="'Avbryt'"
          :visible="showAlertModal"
          @close="closeAlertModal"
          @confirm="confirmDelete"
        />
      </form>
    </div>
  </main>
</template>

<style scoped>
.edit-profile-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  padding: 0 2rem;
}


.error-message, .success-message {
  width: 30%;
  text-align: center;
  font-weight: 500;
  margin-bottom: 1rem;
}

.success-message {
  color: green;
  border: 1px solid green;
  border-radius: 4px;
  padding: 10px 15px;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
  align-items: center;
}

button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.save-icon,
.key-icon,
.alert-icon {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
}
</style>

