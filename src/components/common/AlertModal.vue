<!-- filepath: src/components/Modal.vue -->
<template>
  <div class="modal-overlay" v-if="visible">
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

            :is-valid="inputValidation !== undefined ? inputValidation(inputValue) : undefined"
            @update:model-value="(value) => (inputValue = value)"
          />
          <div class="modal-footer">
            <button v-if=confirmText type="submit" >{{ confirmText }}</button>
            <button class="close-button" @click="closeModal">{{ closeText }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import FormInput from './FormInput.vue';


const props = defineProps({
  title: String,
  description: String,
  visible: Boolean,
  confirmText: {
    type: String,
    required: false
  },
  inputLabel: {
    type: String,
    required: false,
  },
  inputPlaceholder: {
    type: String,
    required: false,
  },
  inputValidation: {
    type: Function as PropType<(value: string) => boolean>,
    required: false,
  },
  isSubmitting: {
    type: Boolean,
    required: false,
  },
  isRequestSent: {
    type: Boolean,
    required: false,
  },
});

const closeText = "Lukk";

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
  z-index: 10; /* Ensure this is higher than other elements */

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

.close-button {
  background-color: var(--color-heading);
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  color: var(--color-header-text);
}



</style>
