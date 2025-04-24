<script setup lang="ts">
import { ref, computed } from 'vue';
import type { PropType } from 'vue';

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
  mode: String as PropType<'view' | 'create'>
});

const emit = defineEmits(['close', 'delete-item', 'save-item', 'update:item']);
const newBatch = ref({ expirationDate: '', amount: 0, unit: 'kg' });
const totalAmount = computed(() =>
  props.item?.batches.reduce((sum, b) => sum + b.amount, 0)
);

const addBatch = () => {
  if (!props.item) return;

  const batches = [...props.item.batches];
  const existing = batches.find(b => b.expirationDate === newBatch.value.expirationDate);

  if (existing) {
    existing.amount += newBatch.value.amount;
  } else {
    const newId = Math.max(0, ...batches.map(b => b.id)) + 1;
    batches.push({
      id: newId,
      expirationDate: newBatch.value.expirationDate,
      amount: newBatch.value.amount
    });
  }

  emit('update:item', {
    ...props.item,
    unit: newBatch.value.unit,
    batches
  });

  newBatch.value = { expirationDate: '', amount: 0, unit: 'kg' };
};

const deleteBatch = (id: number) => {
  if (!props.item) return;

  const batches = props.item.batches.filter(b => b.id !== id);
  emit('update:item', { ...props.item, batches });
};

const saveItem = async () => {
  if (!props.item) return;

  const payload = {
    label: props.item.label,
    unit: props.item.unit,
    batches: props.item.batches.map(({ expirationDate, amount }) => ({ expirationDate, amount }))
  };

  // await api.post('/items', payload);
  console.log('Prepared for backend:', payload);

  emit('save-item', payload);
  emit('close');
};
</script>

<template>
  <div v-if="item" class="modal-overlay">
    <div class="modal-content">
      <h2 class="modal-title">{{ mode === 'create' ? 'Nytt element' : item.label }}</h2>

      <div v-if="mode === 'create'">
        <input v-model="item.label" class="input" placeholder="Navn på vare" />
        <select v-model="item.unit" class="input">
          <option value="g">gram</option>
          <option value="kg">kilo</option>
          <option value="ml">milliliter</option>
          <option value="l">liter</option>
          <option value="stk">stykk</option>
        </select>
      </div>

      <div>
        <h3>Batches</h3>
        <div v-for="batch in item.batches" :key="batch.id" class="batch-row">
          <span>{{ batch.amount }} {{ item.unit }} - {{ batch.expirationDate }}</span>
          <button class="button small" @click="deleteBatch(batch.id)">Slett</button>
        </div>
      </div>

      <div>
        <input v-model="newBatch.expirationDate" type="date" class="input" />
        <input v-model.number="newBatch.amount" type="number" min="0" class="input" placeholder="Mengde" />
        <select v-model="newBatch.unit" class="input">
          <option value="g">gram</option>
          <option value="kg">kilo</option>
          <option value="ml">milliliter</option>
          <option value="l">liter</option>
          <option value="stk">stykk</option>
        </select>
        <button class="button primary" @click="addBatch">Legg til batch</button>
      </div>

      <p><strong>Total mengde:</strong> {{ totalAmount }} {{ item.unit }}</p>

      <button class="button" @click="$emit('close')">Lukk</button>
      <button v-if="mode === 'create'" class="button primary" @click="saveItem">Lagre nytt element</button>
      <button v-else class="button danger" @click="$emit('delete-item')">Slett element</button>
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
  background: var(--vt-c-white);
  padding: 2rem;
  border-radius: 1rem;
  width: 600px;
  max-width: 90%;
  text-align: center;
  color: var(--color-text);
  margin: 0 auto;
}

.modal-title {
  color: var(--color-heading);
  margin-bottom: 1rem;
}

.batch-row {
  display: flex;
  justify-content: space-between;
  margin: 1rem 0;
  font-size: 1.2rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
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
  margin: 0.5rem;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: filter 0.2s;
}

.button.primary {
  background-color: var(--color-blue);
  color: var(--vt-c-white);
}

.button.danger {
  background-color: var(--color-orange);
  color: var(--vt-c-white);
}

.button.small {
  font-size: 0.8rem;
  padding: 0.4rem 0.8rem;
}

.button:hover {
  filter: brightness(var(--hover-brightness));
}
</style>
