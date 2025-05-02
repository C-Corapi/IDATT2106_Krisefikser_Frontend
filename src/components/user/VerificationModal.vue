<script setup lang="ts">
import FormInput from '@/components/common/FormInput.vue'
import { ref } from 'vue'
import router from '@/router'
import { apiClient } from '@/api/apiClient.ts'

const props = defineProps<{ email: string }>();

const emit = defineEmits(['close', 'verified', 'unverified']);

const label = 'Skriv inn koden her: '
const codePlaceholder = 'Verifikasjonskode'

const errorMessage = ref('');
const successMessage = ref('');
const code= ref('');
const isCodeValid = ref<boolean | undefined>(undefined);
const validateCode = (code: string): boolean => code.length >= 0;

const handleVerify = async () => {
  isCodeValid.value = validateCode(code.value);
  if (!isCodeValid.value) {
    errorMessage.value = 'Koden er ugyldig.';
    return;
  }

  try {
    const response = await apiClient.post(`/auth/verify/${props.email}/${code.value}`);

    if (response) {
      successMessage.value = 'Verifisering vellykket!';
      errorMessage.value = '';
      setTimeout(() => {
        emit('close');
        router.push('/profile');
      }, 1000);
    } else {
      errorMessage.value = 'Ugyldig kode.';
    }
  } catch (error) {
    errorMessage.value = 'Verifisering feilet.';
    console.error('Login failed:', error);
  }
};

</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="modal-content">
      <div class="page-wrapper">
        <h1>Verifikasjonskode</h1>
        <h2>Skriv inn koden du har mottat på epost for å verifisere deg</h2>

        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="success-message">
          {{ successMessage }}
        </div>

        <FormInput
          id="email"
          :label="label"
          :model-value="code"
          :placeholder="codePlaceholder"
          :required="true"
          :is-valid="isCodeValid"
          @update:model-value="(value) => (code = value)"
        />
      </div>
      <button class="button" @click="handleVerify">Verifiser</button>
      <button class="button" @click="emit('close')">Lukk</button>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  z-index: 9999;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 100vh;
  overflow-y: auto;
}
.modal-content {
  position: relative;
  z-index: 10000;
  background: var(--vt-c-white);
  padding: 2rem;
  border-radius: 1rem;
  width: 800px;
  max-width: 90%;
  max-height: 90vh;
  text-align: center;
  color: var(--color-text);
  overflow-y: auto;
}

.error-message {
  color: #ff4d4d;
  background-color: rgba(255, 77, 77, 0.1);
  border: 1px solid #ff4d4d;
  border-radius: 4px;
  padding: 10px 15px;
  width: 80%;
  text-align: center;
  font-weight: 500;
  margin-left: auto;
  margin-right: auto;
}

.success-message {
  color: green;
  background-color: rgba(56, 193, 114, 0.05);
  border: 1px solid green;
  border-radius: 4px;
  padding: 10px 15px;
  width: 80%;
  text-align: center;
  font-weight: 500;
  margin-left: auto;
  margin-right: auto;
}

</style>
