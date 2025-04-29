<script setup lang="ts">
  import { computed, ref, watch } from 'vue'
  import { CircleX, Trash2, Pencil, Save } from 'lucide-vue-next';
  import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
  import type { Item } from '@/types/Item.ts'
  import type { NewItem } from '@/types/dto/NewItem.ts'
  import type { ItemType } from '@/types/ItemType.ts'
  import { addItem, deleteItem, getAllItemsOfType, getAllItemTypes, updateItem } from '@/api/storage.ts'

  const items = ref<Item[]>([])
  const itemTypes = ref<ItemType[]>([])

  const props = defineProps<({
    mode: 'view' | 'create',
    item: ItemThumbnail | NewItem | null,
  })>();

  const loadModalData = async () => {
    if (props.item?.name && props.mode === 'view') {
      await updateItems();
      console.log(items.value);
      localLabel.value = props.item?.name;
      newItem.value.name = localLabel.value;
    }
    if (props.mode === 'create') {
      itemTypes.value = await getAllItemTypes();
      console.log(itemTypes);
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
    }
    await addItem(newItem.value);
    if (props.mode === 'view') {
      await updateItems();
    } else if (props.mode === 'create') {
      emit('close');
    }
    validationMessage.value = '';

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
          <button class="button" @click="emit('close')">
            <CircleX :size="40" />
          </button>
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
          </select>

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
                <span>{{ currentType?.unit ?? '' }}</span>
              </div>

              <div class="input-wrapper">
                <label for="date">Utløpsdato</label>
                <input
                  v-model="newItem.expirationDate"
                  type="date"
                  class="input"
                />
              </div>

              <button class="button" @click="handleAddItem">
                <Save :size="40" />
              </button>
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

              <span>Utløper: {{ `${batch.expirationDate.getUTCDate()}/${batch.expirationDate.getUTCMonth()+1}/${batch.expirationDate.getUTCFullYear()}`}}</span>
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
                <button class="button" @click="editItem(batch)">
                  <Pencil :size="40" />
                </button>
              </template>
            </div>

            <button class="button" @click="handleDeleteItem(batch.id)">
              <Trash2 :size="40" />
            </button>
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
                <span>{{ props.item.name }}</span>
              </div>

              <div class="input-wrapper">
                <label for="date">Utløper: </label>
                <input
                  v-model="newItem.expirationDate"
                  type="date"
                  class="input"
                />
              </div>

              <button class="button" @click="handleAddItem">
                <Save :size="40" />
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
