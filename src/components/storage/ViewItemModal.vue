<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
import type { NewItem } from '@/types/dto/NewItem.ts';
import type { Item } from '@/types/Item.ts';
import { addItem, deleteItem, getAllItemsOfType, updateItem } from '@/api/apiStorage.ts'
import FormInput from '@/components/common/FormInput.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  itemThumbnail: {
    type: Object as () => ItemThumbnail,
    required: true,
  },
  groupId: {
    type: Number,
    default: null,  // Household if null
  },
  isOwner: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'updateItem'): void;
  (e: 'delete', item: ItemThumbnail): void;
}>();

const items = ref<Item[]>([]);
const editItemId = ref<number | null>(null);
const editedAmount = ref<number>(0);
const newItemAmount = ref<number>(0);
const newItemDate = ref<string>('');

const onClose = () => {
  emit('close');
};

const loadModalData = async () => {
  items.value = await getAllItemsOfType(props.itemThumbnail.name, props.groupId);
};

const openEditItem = (item: Item) => {
  editItemId.value = item.id;
  editedAmount.value = item.amount;
};

const handleCancelEditItem = () => {
  editItemId.value = null;
  editedAmount.value = 0;
}

const handleAddItem = async () => {
  const newItem: NewItem = {
    name: props.itemThumbnail.name,
    amount: newItemAmount.value,
    expirationDate: newItemDate.value,
  };
  await addItem(newItem, props.groupId);
  await updateItems();
  newItemAmount.value = 0;
  newItemDate.value = '';
};

const handleDeleteItem = async (item: Item) => {
  await deleteItem(item.id, props.groupId);
  await updateItems();
};

const handleEditItem = async () => {
  if (editItemId.value) {
    await updateItem(editItemId.value, editedAmount.value, props.groupId);
    handleCancelEditItem();
    await updateItems();
  }
}

const updateItems = async () => {
  await loadModalData();
  emit('updateItem');
}

watch(() => props.itemThumbnail,
  (newVal) => {
    if (newVal && newVal.name) {
      loadModalData();
    }
  },
  { immediate: true }
);
</script>

<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">{{itemThumbnail.name}}</h2>
        <button class="modal-button" @click="onClose">×</button>
      </div>
      <div class="modal-body">
          <div v-for="item in items" :key="item.id" class="storage-item">
            <template v-if="editItemId === item.id">
              <FormInput
                id="item-amount"
                :model-value="editedAmount"
                label="Mengde"
                type="number"
                min="0"
                @update:model-value="(value) => (editedAmount = value)"
              />
            </template>
            <template v-else>
              <div>
                Mengde: {{ item.amount }} {{ props.itemThumbnail.unit }}
              </div>
            </template>
            <div v-if="item.expirationDate">
              Utløpsdato: {{ `${item.expirationDate.getUTCDate()}/${item.expirationDate.getUTCMonth()+1}/${item.expirationDate.getUTCFullYear()}` }}
            </div>
            <template v-if="isOwner">
              <template v-if="editItemId === item.id">
                <button class="modal-button" @click="handleEditItem">Lagre</button>
                <button class="modal-button" @click="handleCancelEditItem">Avbryt</button>
              </template>
              <template v-else>
                <button class="modal-button" @click="openEditItem(item)">Rediger</button>
              </template>
              <button class="modal-button" @click="handleDeleteItem(item)">Slett</button>
            </template>
          </div>
          <form @submit.prevent="handleAddItem" class="form-row" v-if="isOwner">
            <FormInput
              id="item-amount"
              :model-value="newItemAmount"
              label="Mengde"
              :required="true"
              type="number"
              min="0"
              @update:model-value="(value) => (newItemAmount = value)"
            />
            <span>{{itemThumbnail.unit}}</span>
            <FormInput
              id="item-expiration-date"
              :model-value="newItemDate"
              label="Utløpsdato"
              type="date"
              :required="false"
              @update:model-value="(value) => (newItemDate = value)"
            />
            <button class="modal-button" type="submit">Legg til</button>
          </form>
        <template v-if="!groupId && isOwner">
          <button class="modal-button" @click="emit('delete', itemThumbnail)">Slett alt</button>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
