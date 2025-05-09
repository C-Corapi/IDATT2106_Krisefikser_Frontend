<script setup lang="ts">
import { computed, ref } from 'vue';
import InputVisibility  from '@/components/common/InputVisibility.vue';
import { Check, X } from 'lucide-vue-next';
import DOMPurify from 'dompurify';

const props = defineProps({
  modelValue: {
    type: [String, Number, Date],
    default: '',
    },
  label: {
    type: String,
    required: false,
    default: '',
    },
  id: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  required: {
    type: Boolean,
    default: false,
  },
  requirements: {
    type: Array as () => Array<{ text: string; isValid: boolean }>,
    default: () => [],
    required: false,
  },
  maxlength: {
    type: Number,
    default: null,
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
  unit: {
    type: String,
    default: null,
  },
  size: {
    type: String,
    default: 'medium',
  },
  autocomplete: {
    type: String,
    default: undefined,
  }
});

const emit = defineEmits(['update:modelValue']);
const inputType = ref(props.type);

const updateValue = (event: Event) => {

  const target = event.target as HTMLInputElement;
  const rawValue = target.value;
  // Sanitize the input value
  const sanitizedValue = DOMPurify.sanitize(rawValue);
  // Emit the sanitized value
  emit('update:modelValue', sanitizedValue);
};



const updateType = (newType: string) => {
  console.log(newType)
  inputType.value = newType;
};

const inputClasses = computed(() => {
  return {
    'input-error': props.isValid === false,
    'input-success': props.isValid === true,
  };
});

const inputStyle = computed(() => {
  if (props.type === 'number' && props.unit) {
    const basePadding = 1.5; // rem for spinner
    const charWidth = 0.6; // estimated rem per character
    const unitPadding = props.unit.length * charWidth;
    return {
      paddingRight: `${basePadding + unitPadding}rem`,
    };
  }
  return {};
});

const assignAutocomplete = computed(() => {
  const inputId = props.id?.toLowerCase();

  if (!inputId) return undefined;

  if (inputId.includes('email') || inputId.includes('epost')) return 'email';

  if (inputId.includes('first_name') || inputId.includes('fornavn')) return 'given-name';
  if (inputId.includes('last_name') || inputId.includes('etternavn')) return 'family-name';

  if (inputId.includes('address') || inputId.includes('adresse')) return 'street-address';

  if (inputId.includes('old-password') || inputId.includes('current')) return 'current-password';
  if (inputId.includes('new-password')) return 'new-password';
  if (inputId.includes('repeat') || inputId.includes('confirm')) return 'new-password';
  if (inputId.includes('password')) return 'current-password';

  return undefined;
});

</script>

<template>
  <div :class="['input-container', size]">
    <label :for="id">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>
    <div class="input-wrapper">
      <input
        :id="id"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :maxlength="maxlength"
        :min="min"
        :step="step"
        :class="isValid !== null ? inputClasses : null"
        :style="inputStyle"
        :autocomplete="assignAutocomplete"
        :aria-describedby="[
          placeholder ? `${id}-placeholder-desc` : null,
          requirements.length > 0 ? `${id}-requirements` : null
          ].filter(Boolean).join(' ')"
        @input="updateValue"
      />
      <InputVisibility
        v-if="type === 'password'"
        @update:type="updateType"
      />
      <span
        v-if="placeholder"
        :id="`${id}-placeholder-desc`"
        class="visually-hidden"
      >
        {{ placeholder }}
      </span>

      <div v-if="type === 'number' && unit" class="unit-display">
        {{ unit }}
      </div>
      <div v-if="isValid !== null" class="validation-icon">
        <span v-if="isValid" class="valid-icon"><Check/></span>
        <span v-else class="invalid-icon"><X/></span>
      </div>
    </div>

    <small v-if="helpText" class="help-text">{{ helpText }}</small>

    <ul
      v-if="requirements.length > 0"
      class="requirements"
      :id="`${id}-requirements`"
    >
      <li
        v-for="(requirement, index) in requirements"
        :key="index"
        :class="{ valid: requirement.isValid, invalid: !requirement.isValid }"
      >
        {{ requirement.text }}
      </li>
    </ul>
  </div>
</template>

<style scoped>

.input-container.small .validation-icon {
  display: none;
}

.unit-display {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.9rem;
  color: #606f7b;
  pointer-events: none;
}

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

.input-container.small input {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  min-width: 200px;
}

.input-container input {
  padding: 0.85rem 1.95rem 0.85rem 0.85rem ;
  min-width: 300px;
  width: 100%;
  font-size: 1rem;
  border: 1px solid var(--color-accent-2);
  border-radius: 6px;
  transition: all 0.3s;
  background-color: #f8fafc;
  color: #3d4852;
}
.input-container input[type="password"] {
  /* original padding was 0.85rem top/bottom, 1.95rem right, 0.85rem left */
  /* bump the right padding up so there's room for both icons */
  padding: 0.85rem 4rem 0.85rem 0.85rem;
}


.input-container input:focus {
  border-color: #3490dc;
  outline: none;
  box-shadow: 0 0 0 3px rgba(52, 144, 220, 0.25);
  background-color: #ffffff;
}

.unit-display {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.9rem;
  color: #606f7b;
  pointer-events: none;
}

.input-wrapper {
  position: relative;
  width: 100%;
  z-index: 1;
}

.requirements {
  list-style: none;
  padding: 0;
  margin: 10px 0;
  font-size: 0.9rem;
}

.requirements li {
  margin: 5px 0;
}

.requirements li.valid {
  color: green;
}

.requirements li.invalid {
  color: var(--color-danger-text);
  font-weight: bold;
}

.required {
  color: var(--color-danger);
  margin-left: 2px;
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
  right: 0.75rem;
  transform: translateY(-50%);
  top: 50%;
  z-index: 2;
}

.input-wrapper input[type="password"] ~ .validation-icon {
  right: 2.5rem;  /* tweak this value until it sits nicely beside your eye-toggle */
}

.input-wrapper input#password[type="text"] ~ .validation-icon {
  right: 2.5rem; /* tweak as needed */
}

.input-wrapper input[type="number"] ~ .validation-icon {
  right: 3.5rem; /* tweak this value up/down until it sits just left of your unit-display */
}

.validation-icon svg {
  width: 1.5rem;
  height: 1.5rem;
  display: block;
}

.invalid-icon {
  color: var(--color-danger);
}

.help-text {
  color: #606f7b;
  margin-top: 4px;
  font-size: 0.85rem;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  clip-path: inset(50%);
  border: 0;
  padding: 0;
  margin: -1px;
}

@media (max-width: 480px) {
  .input-container {
    width: 100%;
    margin-top: 0.75rem;
  }

  .input-container input {
    min-width: 0 !important; /* remove fixed minimum */
    width: 100% !important; /* full width */
    padding-right: 1.25rem !important; /* room for icon/unit */
  }

  .input-wrapper {
    width: 100% !important;
  }

  /* reposition unit and validation icons so they never overflow */
  .unit-display {
    right: 8px !important;
  }

  .validation-icon {
    right: 8px !important;
  }
  .input-wrapper input#event-radius[type="number"] ~ .validation-icon {
    right: 3.5rem !important; /* tweak this value up/down until it sits just left of your unit-display */
  }
  .input-wrapper input#event-start-time  ~ .validation-icon,
  .input-wrapper input#event-end-time  ~ .validation-icon {
    right: 2.5rem !important;
  }
}

</style>
