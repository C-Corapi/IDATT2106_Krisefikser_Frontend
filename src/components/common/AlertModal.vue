<script setup lang="ts">
import { ref } from 'vue';
import FormInput from './FormInput.vue';

const props = withDefaults(defineProps<{
  title: string;
  description: string;
  confirmText?: string;
  inputLabel?: string;
  inputPlaceholder?: string;
  inputValidation?: (value: string) => boolean | undefined;
  isSubmitting?: boolean;
  isRequestSent?: boolean;
  closeText?: string;
}>(), {
  closeText: 'Lukk',
});

const emit = defineEmits(['close', 'confirm']);

const inputValue = ref('');


const closeModal = () => {
  emit('close');
};

const handleFormSubmit = () => {
  // If input is required and validation fails, do not emit the confirm event
  if (props.inputLabel && props.inputValidation && !props.inputValidation(inputValue.value)) {
    console.error('Invalid input:', inputValue.value);
    return;
  }

  // Emit the confirm event with the input value (or empty string if no input)
  emit('confirm', inputValue.value);
};
</script>

<template>
  <div class="modal-overlay">
    <div class="modal">
        <h2 class="alert-title">{{ title }}</h2>
      <div class="modal-body">
        <p>{{ description }}</p>
        <form  class="column" @submit.prevent="handleFormSubmit">
          <FormInput
            v-if="inputLabel && !isRequestSent"
            id="alert-input"
            :label="inputLabel"
            :model-value="inputValue"
            :placeholder="inputPlaceholder"
            :required="true"

            :is-valid="inputValue && inputValidation ? inputValidation(inputValue) : undefined"
            @update:model-value="(value) => (inputValue = value)"
          />
          <div class="modal-footer">
            <button v-if=confirmText :disabled="inputValidation ? !inputValidation(inputValue) : undefined" type="submit" >{{ confirmText }}</button>
            <button class="close-button" @click="closeModal">{{ closeText }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>

.alert-title {
  font-size: 2rem;
  margin-bottom: 10px;

}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100000; /* Ensure this is higher than other elements */
}

.modal {
  background-color: var(--color-background);
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  text-align: center;
  z-index: 1000;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.5rem;
}

.modal-body {
  margin: 20px 0;
}
</style>
