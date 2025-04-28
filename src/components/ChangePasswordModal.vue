<script setup lang="ts">
import { ref, watch } from 'vue';
import FormInput from '@/components/FormInput.vue';

defineProps<{
  show: boolean;
}>()

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'confirm', payload: { oldPassword: string; newPassword: string }): void;
}>();

const oldPasswordText = 'Gammelt passord';
const oldPasswordPlaceholder = 'Skriv inn det gamle passordet ditt';

const newPasswordText = 'Nytt passord';
const newPasswordPlaceholder = 'Skriv inn det nye passordet ditt';

const repeatNewPasswordText = 'Bekreft nytt passord';
const repeatNewPasswordPlaceholder = 'Gjenta det nye passord for å bekrefte';

const oldPassword = ref('');
const newPassword = ref('');
const repeatNewPassword = ref('');
const errorMessage = ref('');

const isOldPasswordValid = ref<boolean | undefined>(undefined);
const isNewPasswordValid = ref<boolean | undefined>(undefined);
const isRepeatNewPasswordValid = ref<boolean | undefined>(undefined);
const passwordRequirements = ref([
  { text: '', isValid: false },
  { text: '', isValid: false },
  { text: '', isValid: false },
  { text: '', isValid: false }
]);

const validateOldPassword = (password: string) => password.length > 0;

const validateNewPassword = (password: string) => {
  passwordRequirements.value = [
    { text: 'Minst 8 tegn', isValid: password.length >= 8 },
    { text: 'Maksimalt 20 tegn', isValid: password.length <= 20 },
    { text: 'Inneholder minst én liten bokstav', isValid: /[a-z]/.test(password) },
    { text: 'Inneholder minst ett tall', isValid: /[0-9]/.test(password) }
  ];
};
const validateRepeatPassword = (password: string, repeatPassword: string): boolean => password === repeatPassword;

watch(oldPassword, (newValue) => {
  isOldPasswordValid.value = validateOldPassword(newValue);
});

watch(newPassword, (newValue) => {
  validateNewPassword(newValue);
  isNewPasswordValid.value = passwordRequirements.value.every((req) => req.isValid);
});

watch(repeatNewPassword, (newValue) => {
  isRepeatNewPasswordValid.value = validateRepeatPassword(newPassword.value, newValue);
});

const validatePasswords = (): boolean => {
  console.log('Validation states:', {
    isOldPasswordValid: isOldPasswordValid.value,
    isPasswordValid: isNewPasswordValid.value,
    isRepeatPasswordValid: isRepeatNewPasswordValid.value,
  });

  if (!isOldPasswordValid.value || !isNewPasswordValid.value || !isRepeatNewPasswordValid.value) {
    errorMessage.value = 'Vennligst fyll inn de nødvendige feltene korrekt.';
    return false;
  }
  errorMessage.value = '';
  return true;
};

const handleConfirm = () => {
  if (validatePasswords()) {
    emit('confirm', { oldPassword: oldPassword.value, newPassword: newPassword.value });
  }
};
</script>

<template>
  <div v-if="show" class="modal-overlay" @click.self="emit('close')">
    <div class="modal-content">
      <h2>Endre passord</h2>
      <p>Fyll inn feltene nedenfor for å oppdatere passordet ditt.</p>

      <div class="modal-fields">
        <FormInput
          id="old-password"
          :label="oldPasswordText"
          :model-value="oldPassword"
          :placeholder="oldPasswordPlaceholder"
          :required="true"
          :is-valid="isOldPasswordValid"
          type="password"
          @update:model-value="(value) => (oldPassword = value)"
        />
        <FormInput
          id="new-password"
          :label="newPasswordText"
          :model-value="newPassword"
          :placeholder="newPasswordPlaceholder"
          :required="true"
          :is-valid="isNewPasswordValid"
          :requirements="passwordRequirements"
          type="password"
          @update:model-value="(value) => (newPassword = value)"
        />

        <FormInput
          id="repeatPassword"
          :label="repeatNewPasswordText"
          :model-value="repeatNewPassword"
          :placeholder="repeatNewPasswordPlaceholder"
          :required="true"
          :is-valid="isRepeatNewPasswordValid"
          type="password"
          @update:model-value="(value) => (repeatNewPassword = value)"
        />
      </div>

      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

      <div class="modal-buttons">
        <button type="button" @click="emit('close')" class="cancel-button">Avbryt</button>
        <button type="button" @click="handleConfirm" class="save-button">Lagre</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-fields {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
}

.modal-buttons {
  display: flex;
  justify-content: space-around;
  margin-top: 2rem;
}

.cancel-button,
.save-button {
  width: 120px;
  height: 40px;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
}

.cancel-button {
  background-color: var(--color-background-mute);
  color: var(--color-text);
}

.save-button {
  background-color: var(--color-orange);
  color: var(--color-accent-1);
}

.cancel-button:hover,
.save-button:hover {
  filter: brightness(var(--hover-brightness, 0.9));
}

.error-message {
  margin-top: 1rem;
  color: #e3342f;
  font-size: 0.9rem;
}
</style>
