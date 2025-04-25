<script setup lang="ts">
import { ref, watch } from 'vue';
import type { PropType } from 'vue';
import { CircleX, Trash2, Pencil, Save } from 'lucide-vue-next';

interface Batch {
  id: number;
  expirationDate: string;
  amount: number;
}

interface Item {
  id: number;
  label: string;
  unit: string;
  batches: Batch[];
}

const props = defineProps({
  item: Object as PropType<Item | null>,
  mode: String as PropType<'view' | 'create'>,
  availableItems: Array as PropType<{ label: string; unit: string }[]>
});

const emit = defineEmits(['close', 'delete-item', 'save-item', 'update:item']);

const localLabel = ref('');
watch(
  () => props.item?.label,
  (newVal) => {
    if (newVal) localLabel.value = newVal;
  },
  { immediate: true }
);

const cancelEditBatch = () => {
  editingBatchId.value = null;
  editedAmount.value = null;
};


const newBatch = ref<Omit<Batch, 'id'>>({ expirationDate: '', amount: 0 });
const validationMessage = ref('');
const hasTriedToAdd = ref(false);
const editingBatchId = ref<number | null>(null);
const editedAmount = ref<number | null>(null);

const isValidBatch = (batch: Omit<Batch, 'id'>) =>
  batch.expirationDate.trim() !== '' && batch.amount > 0;

const getUpdatedItem = (batches: Batch[]) => ({
  ...props.item!,
  label: localLabel.value,
  batches
});

const addBatch = () => {
  if (!props.item) return;
  hasTriedToAdd.value = true;

  if (!isValidBatch(newBatch.value)) {
    validationMessage.value = 'Fyll ut både utløpsdato og gyldig mengde.';
    return;
  }

  validationMessage.value = '';
  const batches = [...props.item.batches];
  const existing = batches.find(b => b.expirationDate === newBatch.value.expirationDate);

  if (existing) {
    existing.amount += newBatch.value.amount;
  } else {
    const newId = Math.max(0, ...batches.map(b => b.id)) + 1;
    batches.push({ id: newId, ...newBatch.value });
  }

  emit('update:item', getUpdatedItem(batches));
  newBatch.value = { expirationDate: '', amount: 0 };
  hasTriedToAdd.value = false;
};

const editBatch = (batch: Batch) => {
  editingBatchId.value = batch.id;
  editedAmount.value = batch.amount;
};

const saveEditedBatch = () => {
  if (!props.item || editingBatchId.value === null || editedAmount.value === null) return;

  const batches = props.item.batches.map((b) =>
    b.id === editingBatchId.value ? { ...b, amount: editedAmount.value! } : b
  );

  emit('update:item', getUpdatedItem(batches));
  editingBatchId.value = null;
  editedAmount.value = null;
};

const deleteBatch = (id: number) => {
  if (!props.item) return;
  const updated = props.item.batches.filter(b => b.id !== id);
  emit('update:item', getUpdatedItem(updated));
};
</script>

<template>
  <div v-if="props.item" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <button class="button" @click="emit('close')">
          <CircleX :size="40" />
        </button>
      </div>

      <h2 class="modal-title">
        {{ mode === 'create' ? 'Nytt element' : props.item.label }}
      </h2>

      <!-- CREATE MODE -->
      <div v-if="mode === 'create'">
        <select v-model="localLabel" class="input">
          <option
            v-for="item in availableItems"
            :key="item.label"
            :value="item.label"
          >
            Element: {{ item.label }}
          </option>
        </select>

        <div class="new-batch-form">
          <div class="batch-display">
            <div class="input-wrapper">
              <label for="amount">Mengde</label>
              <input
                v-model.number="newBatch.amount"
                type="number"
                min="0"
                class="input"
              />
              <span>{{ props.item.unit }}</span>
            </div>

            <div class="input-wrapper">
              <label for="date">Utløpsdato</label>
              <input
                v-model="newBatch.expirationDate"
                type="date"
                class="input"
              />
            </div>

            <button class="button" @click="addBatch">
              <Pencil :size="40" />
            </button>
          </div>
        </div>
      </div>

      <!-- VIEW MODE -->
      <div v-if="mode === 'view'">
        <div
          v-for="batch in props.item.batches"
          :key="batch.id"
          class="batch-display"
        >
          <div style="display: flex; align-items: center; gap: 1rem;">
            <template v-if="editingBatchId === batch.id">
              <input
                type="number"
                v-model.number="editedAmount"
                min="0"
                class="input"
                style="width: 5rem;"
              />
            </template>
            <template v-else>
              Mengde: {{ batch.amount }} {{ props.item.unit }}
            </template>

            <span>Utløper: {{ batch.expirationDate }}</span>
          </div>

          <div>
            <template v-if="editingBatchId === batch.id">
              <button class="button" @click="saveEditedBatch" title="Lagre">
                <Save :size="24" />
              </button>
              <button class="button" @click="cancelEditBatch" title="Avbryt">
                <CircleX :size="24" />
              </button>
            </template>

            <template v-else>
              <button class="button" @click="editBatch(batch)">
                <Pencil :size="40" />
              </button>
            </template>
          </div>

          <button class="button" @click="deleteBatch(batch.id)">
            <Trash2 :size="40" />
          </button>
        </div>

        <div class="new-batch-form">
          <div class="batch-display">
            <div class="input-wrapper">
              <label for="amount">Mengde: </label>
              <input
                v-model.number="newBatch.amount"
                type="number"
                min="0"
                class="input"
              />
              <span>{{ props.item.unit }}</span>
            </div>

            <div class="input-wrapper">
              <label for="date">Utløper: </label>
              <input
                v-model="newBatch.expirationDate"
                type="date"
                class="input"
              />
            </div>

            <button class="button" @click="addBatch">
              <Pencil :size="40" />
            </button>
          </div>

          <p v-if="hasTriedToAdd && validationMessage" class="validation-message">
            {{ validationMessage }}
          </p>
        </div>

        <button class="button" @click="emit('delete-item')">
          <Trash2 :size="40" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  position: relative;
  background: var(--vt-c-white);
  padding: 2rem;
  border-radius: 1rem;
  width: 800px;
  max-width: 90%;
  text-align: center;
  color: var(--color-text);
}

.modal-header {
  position: absolute;
  top: 1rem;
  right: 1rem;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-orange);
  margin-bottom: 1rem;
}

.batch-display {
  display: flex;
  margin: 1rem 0;
  font-size: 1.2rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
  justify-content: space-around;
  align-items: center;
}

.input {
  margin: 0.5rem;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--color-border);
  border-radius: 5px;
  background-color: var(--color-background-mute);
  color: var(--color-text);
}

.button {
  cursor: pointer;
  transition: filter 0.2s;
  color: var(--color-blue);
  background: transparent;
  border: none;
  width: 5rem;
}

.button:hover {
  color: var(--color-border-hover);
}

.validation-message {
  color: red;
  margin-top: 0.5rem;
  font-size: 0.9rem;
}
</style>
