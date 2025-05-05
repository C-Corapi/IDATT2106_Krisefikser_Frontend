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
  z-index: 9999;
  overflow-y: auto;
}
.modal-content {
  z-index: 10000;
  overflow-y: auto;
}

</style>
