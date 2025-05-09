<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import FormInput from '@/components/common/FormInput.vue';
import FormSelect from '@/components/common/FormSelect.vue';
import type { NewItem } from '@/types/dto/NewItem.ts';
import type { ItemName } from '@/types/ItemName.ts'
import { getAllItemNamesInCategory } from '@/api/storage'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  units: {
    type: Array as () => Array<string>,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
});

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'create', item: NewItem): void;
}>();

const nameText = 'Navn';
const amountText = 'Mengde';
const expirationDateText = 'Utløpsdato';
const unitText = 'Enhet';

const customNameText = 'Egendefinert navn';
const namePlaceholder = 'Velg navn';
const unitPlaceholder = 'Velg enhet';
const expirationDatePlaceholder = 'Velg utløpsdato';
const amountPlaceholder = 'Skriv inn mengde';
const customNamePlaceholder = 'Skriv inn egendefinert navn';

const isNameValid = computed(() => {
  return selectedLabel.value.length > 0;
});
const isAmountValid = computed(() => {
  return amount.value > 0;
});
const isExpirationDateValid = computed(() => {
  return expirationDate.value.length > 0;
});
const isUnitValid = computed(() => {
  return selectedUnit.value.length > 0;
});
const isCustomNameValid = computed(() => {
  return name.value.length > 0;
})

const names = ref<ItemName[]>([]);
const name = ref<string>('');
const amount = ref<number>(0);
const expirationDate = ref<string>('');
const selectedLabel = ref<string>('');
const selectedUnit = ref<string>('');
const errorMessage = ref<string>('');

const nameOptions = computed(() => {
  const options = names.value.map((itemName: ItemName) => ({
    value: itemName.name,
    text: itemName.name,
  }));
  options.push({
    value: 'Custom',
    text: 'Egendefinert',
  });
  return options;
});
const isCustomSelected = computed(() => {
  return selectedLabel.value === 'Custom';
})
const currentUnit = computed(() => {
  const selected = names.value.find((itemName: ItemName) => itemName.name === selectedLabel.value);
  return selected ? selected.unit : '';
})

const onClose = () => {
  emit('close');
};

const handleSubmit = () => {
  if (!isNameValid.value || !isAmountValid.value || !isExpirationDateValid.value || (isCustomSelected.value && !isUnitValid.value)) {
    errorMessage.value = 'Vennligst fyll ut alle feltene.';
    return;
  }
  createItem();
  onClose();
};

const createItem = () => {
  if (isCustomSelected.value) {
    emit('create', {
      name: name.value,
      amount: amount.value,
      expirationDate: expirationDate.value,
      category: props.category,
      unit: selectedUnit.value,
    });
  } else {
    emit('create', {
      name: selectedLabel.value,
      amount: amount.value,
      expirationDate: expirationDate.value,
      category: props.category,
    });
  }
}

const loadModalData = async () => {
  names.value = await getAllItemNamesInCategory(props.category);
  name.value = '';
  amount.value = 0;
  expirationDate.value = '';
  selectedLabel.value = '';
}

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    loadModalData();
  }
});

</script>

<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <button class="modal-button" @click="onClose">Lukk</button>
      </div>
      <h2 class="modal-title">Legg til ny</h2>
      <form @submit.prevent="handleSubmit">
        <FormSelect
          id="item-name"
          :model-value="selectedLabel"
          :label="nameText"
          :options="nameOptions"
          :required="true"
          :placeholder="namePlaceholder"
          :is-valid="isNameValid"
          @update:model-value="(value) => (selectedLabel = value)"
        />
        <FormInput
          id="item-name-custom"
          v-if="isCustomSelected"
          :model-value="name"
          :label="customNameText"
          :required="true"
          :is-valid="isCustomNameValid"
          :placeholder="customNamePlaceholder"
          @update:model-value="(value) => (name = value)"
        />
        <FormInput
          id="item-amount"
          :model-value="amount"
          :label="amountText"
          :required="true"
          type="number"
          min="0"
          :unit="currentUnit"
          :is-valid="isAmountValid"
          :placeholder="amountPlaceholder"
          @update:model-value="(value) => (amount = value)"
        />
        <FormSelect
          v-if="isCustomSelected"
          id="item-unit"
          :model-value="selectedUnit"
          :label="unitText"
          :options="units.map(unit => ({ value: unit, text: unit }))"
          :required="true"
          :is-valid="isUnitValid"
          :placeholder="unitPlaceholder"
          @update:model-value="(value) => (selectedUnit = value)"
        />
        <FormInput
          id="item-expiration-date"
          :model-value="expirationDate"
          :label="expirationDateText"
          type="date"
          :required="true"
          :is-valid="isExpirationDateValid"
          :placeholder="expirationDatePlaceholder"
          @update:model-value="(value) => (expirationDate = value)"
        />
        <div class="actions">
          <button type="submit" class="modal-button">Legg til</button>
        </div>
      </form>
    </div>
  </div>
</template>
