<script setup lang="ts">
import { computed, ref } from 'vue';
import InputVisibility  from '@/components/common/InputVisibility.vue';
import { Check, X } from 'lucide-vue-next';

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  label: {
    type: String,
    required: false,
  },
  id: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  required: {
    type: Boolean,
    default: false,
  },
  options: {
    type: Array as () => Array<{ value: string; text: string }>,
    default: () => [],
    required: false,
  },
  isValid: {
    type: Boolean,
    default: null,
  },
  min: {
    type: [Number, String],
    default: null,
  },
  step: {
    type: [Number, String],
    default: null,
  },
  helpText: {
    type: String,
    default: '',
  },
  showCharCount: {
    type: Boolean,
    default: false,
  },
  hidden: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.value;
  emit('update:modelValue', value);
};


const inputClasses = computed(() => {
  return {
    'input-error': props.isValid === false,
    'input-success': props.isValid === true,
  };
});

const charCount = computed(() => {
  if (typeof props.modelValue === 'string') {
    return props.modelValue.length;
  }
  return 0;
});
</script>

<template>
  <div class="input-container">
    <label :for="id">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>
    <div class="input-wrapper">
      <select
        :id="id"
        :value="modelValue"
        :required="required"
        :class="inputClasses"
        @input="updateValue"
      >
        <option value="" disabled selected hidden>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.text }}
        </option>
      </select>
      <div v-if="isValid !== null" class="validation-icon">
        <span v-if="isValid" class="valid-icon"><Check/></span>
        <span v-else class="invalid-icon"><X/></span>
      </div>
    </div>
    <small v-if="helpText" class="help-text">{{ helpText }}</small>
  </div>
</template>


<style scoped>
.input-container {
  margin-top: 1.2rem;
  position: relative;
  align-items: bottom;
}

.input-container label {
  margin-bottom: 0.5rem;
  font-weight: 600;
  font-size: 0.95rem;
}

.required {
  color: #e3342f;
  margin-left: 2px;
}

.input-wrapper {
  position: relative;
  width: 100%;
}

.input-wrapper select {
  padding: 0.85rem 1.95rem 0.85rem 0.85rem;
  min-width: 300px;
  width: 100%;
  font-size: 1rem;
  border: 1px solid var(--color-accent-2);
  border-radius: 6px;
  transition: all 0.3s;
  background-color: #f8fafc;
  color: #3d4852;
  appearance: none; /* Removes default browser styling for select */
}

.input-wrapper select:focus {
  border-color: #3490dc;
  outline: none;
  box-shadow: 0 0 0 3px rgba(52, 144, 220, 0.25);
  background-color: #ffffff;
}

/* Input validation styles */
.input-error {
  border-color: #e74c3c !important;
  background-color: rgba(231, 76, 60, 0.05);
}

.input-success {
  border-color: #38c172 !important;
  background-color: rgba(56, 193, 114, 0.05);
}

.validation-icon {
  position: absolute;
  right: -10%;
  bottom: 25%;
  z-index: 2;
}

.valid-icon {
  color: #38c172;
}

.invalid-icon {
  color: #e3342f;
}

.help-text {
  color: #606f7b;
  margin-top: 4px;
  font-size: 0.85rem;
}
</style>

