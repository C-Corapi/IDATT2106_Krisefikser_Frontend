<script setup lang="ts">
import { ref, useAttrs } from 'vue';

const props = defineProps<{
  id: string;
  type?: string;
  modelValue?: string | number;
  label: string;
  disabled?: boolean;
  invalid?: boolean;
  multiline?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const inputRef = ref<HTMLInputElement | HTMLTextAreaElement | null>(null);
const attrs = useAttrs();
</script>

<template>
  <div class="input-wrapper">
    <component
      :is="props.multiline ? 'textarea' : 'input'"
      ref="inputRef"
      :id="props.id"
      :type="props.multiline ? undefined : props.type"
      :value="props.modelValue"
      :disabled="props.disabled"
      :class="['custom-input', { invalid: props.invalid, textarea: props.multiline }]"
      :placeholder="props.multiline ? '' : ' '"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      v-bind="attrs"
    />
    <label :for="props.id" class="input-label">{{ props.label }}</label>
  </div>
</template>

<style scoped>
.input-wrapper {
  position: relative;
  width: 100%;
}

.custom-input {
  width: 100%;
  padding: 1rem 1rem 0.5rem;
  border: 4px solid transparent;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  font-family: inherit;
  line-height: 1.5;
  background: white;
  outline: none;
  box-sizing: border-box;
}

.custom-input.number{
  background-position: right 1rem center;
  background-size: 1rem;
}

/* Input-specific height */
.custom-input:not(textarea) {
  height: 3.5rem;
}

/* Textarea-specific styling */
.custom-input.textarea {
  resize: none;
  overflow-y: auto;
}

/* On focus */
.custom-input:focus {
  border-color: var(--color-orange);
}

/* When input is invalid */
.custom-input.invalid {
  border-color: red;
}

.custom-input.valid {
  border-color: var(--color-green);
}

/* Floating label */
.input-label {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  color: red;
  font-weight: 500;
  pointer-events: none;
  transition:
    top 0.2s ease,
    left 0.2s ease,
    font-size 0.2s ease,
    color 0.2s ease;
  z-index: 1;
}



/* Float the label when input is focused or filled */
.custom-input:focus + .input-label,
.custom-input:not(:placeholder-shown) + .input-label {
  top: 0.8rem;
  left: 0.5rem;
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--color-blue)
}
</style>
