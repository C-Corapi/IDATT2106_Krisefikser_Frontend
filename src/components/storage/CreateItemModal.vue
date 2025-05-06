<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import FormInput from '@/components/common/FormInput.vue';
import FormSelect from '@/components/common/FormSelect.vue';
import type { NewItem } from '@/types/dto/NewItem.ts';
import type { ItemName } from '@/types/ItemName.ts'
import { getAllItemNamesInCategory } from '@/api/apiStorage.ts'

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

const names = ref<ItemName[]>([]);
const name = ref<string>('');
const amount = ref<number>(0);
const expirationDate = ref<string>('');
const selectedLabel = ref<string>('');
const selectedUnit = ref<string>('');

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
  onClose();
};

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
        <h2 class="modal-title">Legg til ny</h2>
        <button class="modal-button" @click="onClose">×</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="form-row">
          <FormSelect
            id="item-name"
            :model-value="selectedLabel"
            label="Navn"
            :options="nameOptions"
            :required="true"
            @update:model-value="(value) => (selectedLabel = value)"
          />
          <FormInput
            id="item-name-custom"
            v-if="isCustomSelected"
            :model-value="name"
            label="Egendefinert navn"
            :required="true"
            :is-valid="name.length > 0"
            @update:model-value="(value) => (name = value)"
          />
        </div>
        <div class="form-row">
          <div>
            <FormInput
              id="item-amount"
              :model-value="amount"
              label="Mengde"
              :required="true"
              type="number"
              min="0"
              @update:model-value="(value) => (amount = value)"
            />
            <template v-if="!isCustomSelected">
              {{ currentUnit }}
            </template>
          </div>
          <template v-if="isCustomSelected">
            <FormSelect
              id="item-unit"
              :model-value="selectedUnit"
              label="Enhet"
              :options="units.map(unit => ({ value: unit, text: unit }))"
              :required="true"
              @update:model-value="(value) => (selectedUnit = value)"
            />
          </template>
        </div>
        <FormInput
          id="item-expiration-date"
          :model-value="expirationDate"
          label="Utløpsdato"
          type="date"
          :required="false"
          @update:model-value="(value) => (expirationDate = value)"
        />
        <div class="actions">
          <button type="submit" class="modal-button">Create</button>
        </div>
      </form>
    </div>
  </div>
</template>
