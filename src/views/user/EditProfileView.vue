<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import FormInput from '@/components/common/FormInput.vue';
import ChangePasswordModal from '@/components/user/ChangePasswordModal.vue'
import DeleteAccountModal from '@/components/user/DeleteAccountModal.vue';
import { getCurrentUser, updateUser, updatePassword, deleteUser } from '@/api/user.ts';
import type { UserDTO } from '@/types/dto/UserDTO.ts'

const title = 'Rediger profil';
const description = 'Endre informasjonen din nedenfor og trykk "Lagre endringer".';

const firstNameText = 'Fornavn';
const firstNamePlaceholder = 'Skriv inn fornavnet ditt';
const lastNameText = 'Etternavn';
const lastNamePlaceholder = 'Skriv inn etternavnet ditt';
const emailText = 'E-post';
const emailPlaceholder = 'Skriv inn e-posten din';

const changePasswordButton = 'Endre passord';
const saveButton = 'Lagre endringer';
const deleteButton = 'Slett konto';

const router = useRouter();

const errorMessage = ref('');
const successMessage = ref('');
const firstName = ref('');
const lastName = ref('');
const email = ref('');
const showChangePasswordModal = ref(false);
const showDeleteModal = ref(false);

const isFirstNameValid = ref<boolean | undefined>(undefined);
const isLastNameValid = ref<boolean | undefined>(undefined);
const isEmailValid = ref<boolean | undefined>(undefined);

const validateFirstName = (firstName: string): boolean => /^[a-zA-ZæøåÆØÅ\s]+$/.test(firstName.trim());
const validateLastName = (lastName: string): boolean => /^[a-zA-ZæøåÆØÅ\s]+$/.test(lastName.trim());
const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length >= 6 && email.length <= 40;

const openChangePasswordModal = () => {
  showChangePasswordModal.value = true;
};

const closeChangePasswordModal = () => {
  showChangePasswordModal.value = false;
};

const confirmChangePassword = async (payload: { oldPassword: string; newPassword: string }) => {
  showChangePasswordModal.value = false;
  await handleChangePassword(payload);
};

const openDeleteModal = () => {
  showDeleteModal.value = true;
};

const closeDeleteModal = () => {
  showDeleteModal.value = false;
};

const confirmDelete = async () => {
  showDeleteModal.value = false;
  await handleDeleteUser();
};

watch(firstName, (value) => isFirstNameValid.value = validateFirstName(value));
watch(lastName, (value) => isLastNameValid.value = validateLastName(value));
watch(email, (value) => isEmailValid.value = validateEmail(value));

onMounted(async () => {
  try {
    const user = await getCurrentUser();
    firstName.value = user.firstName;
    lastName.value = user.lastName;
    email.value = user.email;
  } catch (error) {
    console.error('Error fetching user data:', error);
    errorMessage.value = 'Kunne ikke hente brukerdata.';
  }
});

const handleUpdate = async () => {
  if (!isFirstNameValid.value || !isLastNameValid.value || !isEmailValid.value) {
    errorMessage.value = 'Vennligst fyll ut alle feltene korrekt.';
    successMessage.value = '';
    return;
  }

  try {
    const userDto: UserDTO = {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      latitude: 0,
      longitude: 0,
      role: 'USER',
      householdId: 0,
    };

    await updateUser(userDto);
    successMessage.value = 'Profilen ble oppdatert!';
    errorMessage.value = '';
  } catch (error) {
    console.error('Error updating user:', error);
    errorMessage.value = 'Kunne ikke oppdatere profilen.';
    successMessage.value = '';
  }
};

const handleChangePassword = async (payload: { oldPassword: string; newPassword: string }) => {
  try {
   await updatePassword(payload);

    successMessage.value = 'Passordet ble oppdatert!';
    errorMessage.value = '';
  } catch (error) {
    console.error('Error changing password:', error);
    errorMessage.value = 'Kunne ikke endre passord.';
    successMessage.value = '';
  }
};

const handleDeleteUser = async () => {
  const confirmDelete = confirm('Er du sikker på at du vil slette kontoen din? Denne handlingen kan ikke angres.');

  if (!confirmDelete) {
    return;
  }

  try {
    const userId = Number(sessionStorage.getItem('userId'));
    await deleteUser(userId);
    sessionStorage.clear();
    await router.push('/');
  } catch (error) {
    console.error('Error deleting user:', error);
    errorMessage.value = 'Kunne ikke slette brukeren.';
  }
};
</script>

<template>
  <div class="edit-profile-container">
    <h1>{{ title }}</h1>
    <p class="description">{{ description }}</p>

    <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
    <div v-if="successMessage" class="success-message">{{ successMessage }}</div>

    <form @submit.prevent="handleUpdate">
      <div class="form-columns">
        <div class="column">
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
        </div>
      </div>

      <div class="button-group">
        <button type="button" class="change-password-button" @click="openChangePasswordModal">{{ changePasswordButton }}</button>
        <button type="submit" class="save-button">{{ saveButton }}</button>
        <button type="button" class="delete-button" @click="openDeleteModal">{{ deleteButton }}</button>
      </div>

      <ChangePasswordModal
        :show="showChangePasswordModal"
        @close="closeChangePasswordModal"
        @confirm="confirmChangePassword"
      />

      <DeleteAccountModal
        :show="showDeleteModal"
        @close="closeDeleteModal"
        @confirm="confirmDelete"
      />
    </form>
  </div>
</template>

<style scoped>
.edit-profile-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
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

.delete-button {
  background-color: var(--color-danger);
  color: var(--color-danger-text);
}

.delete-button:hover {
  filter: brightness(var(--hover-brightness));
}
</style>

