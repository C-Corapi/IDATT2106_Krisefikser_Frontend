<script setup lang="ts">
  import { computed, ref, watch } from 'vue'
  import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
  import type { Item } from '@/types/Item.ts'
  import type { NewItem } from '@/types/dto/NewItem.ts'
  import type { ItemType } from '@/types/ItemType.ts'
  import {
    addItem,
    deleteItem,
    getAllItemsOfType,
    getAllItemTypes,
    getAllUnits,
    updateItem
  } from '@/api/apiStorage.ts'

  const items = ref<Item[]>([])
  const itemTypes = ref<ItemType[]>([])
  const units = ref<string[]>([]);

  const props = defineProps<({
    mode: 'view' | 'create',
    item: ItemThumbnail | NewItem | null,
    selectedCategory: string | null
  })>();

  const expired = (item: Item): boolean => {
    const today = new Date();
    const expirationDate = new Date(item.expirationDate);
    return expirationDate < today;
  };

  const loadModalData = async () => {
    if (props.item?.name && props.mode === 'view') {
      await updateItems();
      console.log(items.value);
      localLabel.value = props.item?.name;
      newItem.value.name = localLabel.value;
    }
    if (props.mode === 'create') {
      itemTypes.value = await getAllItemTypes();
      if (props.selectedCategory) {
        itemTypes.value = itemTypes.value.filter(
          (type) => type.category === props.selectedCategory
        );
      }
      units.value = await getAllUnits();
      customLabel.value = '';
    }
  };

  watch(
    () => props.item,
    (newItem) => {
      if (newItem) {
        loadModalData();
      }
    },
    { immediate: true }
  );

  const emit = defineEmits(['close', 'delete-item', 'update-item']);

  const localLabel = ref('');
  const customLabel = ref('');
  const selectedUnit = ref<string>('');
  const isCustomSelected = computed(() => localLabel.value === 'Custom');

  const cancelEditBatch = () => {
    editingBatchId.value = null;
    editedAmount.value = null;
  };

  const newItem = ref<NewItem>({ expirationDate: '', amount: 0, name: props.item?.name ?? ''});
  const validationMessage = ref('');
  const hasTriedToAdd = ref(false);
  const editingBatchId = ref<number | null>(null);
  const editedAmount = ref<number | null>(null);
  const currentType = computed(() => {
    return itemTypes.value.find((item) => item.name === localLabel.value);
  });

  const isValidItem = (item: NewItem) =>
    item.expirationDate.trim() !== '' && item.amount > 0;

  const updateItems = async () => {
    items.value = await getAllItemsOfType(props.item?.name ?? '');
  }

  const handleAddItem = async () => {
    if (!props.item) return;
    if (!newItem.value) return;
    hasTriedToAdd.value = true;

    if (!isValidItem(newItem.value)) {
      validationMessage.value = 'Fyll ut både utløpsdato og gyldig mengde.';
      return;
    }
    if (props.mode === 'create') {
      newItem.value.name = localLabel.value;
      if (isCustomSelected.value) {
        newItem.value.category = props.selectedCategory ?? '';
        newItem.value.unit = selectedUnit.value;
        newItem.value.name = customLabel.value;
      }
    }
    await addItem(newItem.value);
    if (props.mode === 'view') {
      await updateItems();
    } else if (props.mode === 'create') {
      emit('close');
    }
    validationMessage.value = '';
    customLabel.value = '';

    emit('update-item');
    newItem.value = { expirationDate: '', amount: 0, name: props.item.name };
    hasTriedToAdd.value = false;
  };

  const editItem = (item: Item) => {
    editingBatchId.value = item.id;
    editedAmount.value = item.amount;
  };

  const saveEditedBatch = async () => {
    if (!props.item || editingBatchId.value === null || editedAmount.value === null) return;


    await updateItem(editingBatchId.value, editedAmount.value);
    await updateItems();

    emit('update-item');
    editingBatchId.value = null;
    editedAmount.value = null;
  };

  const handleDeleteItem = async (id: number) => {
    if (!props.item) return;
    await deleteItem(id);
    await updateItems();
    if (items.value.length === 0) {
      emit('close');
    }
    emit('update-item');
  };
</script>

  <template>
    <div v-if="props.item" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <button class="small-button" @click="emit('close')">Lukk</button>
        </div>

        <h2 class="modal-title">
          {{ mode === 'create' ? 'Nytt element' : props.item.name }}
        </h2>

        <!-- CREATE MODE -->
        <div v-if="mode === 'create'">
          <select v-model="localLabel" class="input">
            <option
              v-for="item in itemTypes"
              :key="item.name"
              :value="item.name"
            >
              {{ item.name }}
            </option>
            <option value="Custom">Custom</option>
          </select>

          <!-- Show custom category input if 'Custom' is selected -->
          <div v-if="isCustomSelected" class="input-wrapper">
            <label>Custom Category Name</label>
            <input
              v-model="customLabel"
              type="text"
              class="input"
              placeholder="category name"
            />
          </div>

          <div class="new-batch-form">
            <div class="batch-display">
              <div class="input-wrapper">
                <label for="amount">Mengde</label>
                <input
                  v-model.number="newItem.amount"
                  type="number"
                  min="0"
                  class="input"
                />
                <!-- If custom, show unit dropdown; otherwise show fixed unit -->
                <template v-if="isCustomSelected">
                  <select v-model="selectedUnit" class="input">
                    <option v-for="unit in units" :key="unit" :value="unit">
                      {{ unit }}
                    </option>
                  </select>
                </template>
                <template v-else>
                  <span>{{ currentType?.unit ?? '' }}</span>
                </template>
              </div>

              <div class="input-wrapper">
                <label for="date">Utløpsdato</label>
                <input
                  v-model="newItem.expirationDate"
                  type="date"
                  class="input"
                />
              </div>

              <button class="small-button" @click="handleAddItem">Lagre</button>
            </div>
          </div>
        </div>

        <!-- VIEW MODE -->
        <div v-if="mode === 'view'">
          <div
            v-for="batch in items"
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
                Mengde: {{ batch.amount }} {{ props.item.unit ?? '' }}
              </template>

              <span :class="{ 'expired-warning': expired(batch) }">
                Utløper: {{ `${batch.expirationDate.getUTCDate()}/${batch.expirationDate.getUTCMonth()+1}/${batch.expirationDate.getUTCFullYear()}`}}
              </span>
            </div>

            <div>
              <template v-if="editingBatchId === batch.id">
                <button class="small-button" @click="saveEditedBatch">Lagre</button>
                <button class="small-button" @click="cancelEditBatch">Avbryt</button>
              </template>

              <template v-else>
                <button class="small-button" @click="editItem(batch)">Rediger</button>
              </template>
            </div>
            <button class="small-button" @click="handleDeleteItem(batch.id)">Slett</button>
          </div>

          <div class="new-batch-form">
            <div class="batch-display">
              <div class="input-wrapper">
                <label for="amount">Mengde: </label>
                <input
                  v-model.number="newItem.amount"
                  type="number"
                  min="0"
                  class="input"
                />
                <span>{{ props.item.unit }}</span>
              </div>

              <div class="input-wrapper">
                <label for="date">Utløper: </label>
                <input
                  v-model="newItem.expirationDate"
                  type="date"
                  class="input"
                />
              </div>

              <button class="small-button" @click="handleAddItem">Lagre</button>
            </div>

            <p v-if="hasTriedToAdd && validationMessage" class="validation-message">
              {{ validationMessage }}
            </p>
          </div>

          <button class="small-button" @click="emit('delete-item')">Slett hele</button>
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

  button.small-button {
    width: 100px;
    height: 40px;
    font-size: 16px;
  }

  .validation-message {
    color: red;
    margin-top: 0.5rem;
    font-size: 0.9rem;
  }
  </style>
