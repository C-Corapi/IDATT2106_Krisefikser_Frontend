<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

type Option = {
  value: string | number;
  label: string;
};

const props = defineProps<{
  modelValue: string | number;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();
</script>

<template>
  <div class="custom-selector">
    <select
      :value="props.modelValue"
      :disabled="props.disabled"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      :class="{ placeholder: props.modelValue === '' }"
    >
      <option disabled value="">{{ props.placeholder ?? 'Velg en kategori' }}</option>
      <option
        v-for="option in props.options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.custom-selector select {
  width: 100%;
  height: 4rem;
  padding: 1rem;
  font-size: 1rem;
  font-weight: 500;
  border: 4px solid transparent;
  border-radius: 12px;
  font-family: inherit;
  background: white;
  color: black;
  appearance: none;
  background-image: url('data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>');
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1rem;
}

.custom-selector select.placeholder {
  color: var(--color-blue);
}

.custom-selector select:focus {
  border-color: var(--color-orange);
}
</style>
