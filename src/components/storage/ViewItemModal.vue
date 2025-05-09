<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
import type { NewItem } from '@/types/dto/NewItem.ts';
import type { Item } from '@/types/Item.ts';
import { addItem, deleteItem, getAllItemsOfType, updateItem } from '@/api/storage'
import FormInput from '@/components/common/FormInput.vue'
import { useUserStore } from '@/stores/userStore';

const userStore = useUserStore();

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

const amountText = 'Mengde';
const expirationDateText = 'Utløpsdato';

const expirationDatePlaceholder = 'Velg utløpsdato';
const amountPlaceholder = 'Skriv inn mengde';

const isAmountValid = computed(() => {
  return newItemAmount.value > 0;
});
const isExpirationDateValid = computed(() => {
  return newItemDate.value.length > 0;
});
const isEditAmountValid = computed(() => {
  return editedAmount.value > 0;
})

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
  if (items.value.length <= 0) {
    onClose();
  }
};

const openEditItem = (item: Item) => {
  editItemId.value = item.id;
  editedAmount.value = item.amount;
};

const handleCancelEditItem = () => {
  editItemId.value = null;
  editedAmount.value = 0;
}

const handleSubmit = async () => {
  if (!isAmountValid.value && !isExpirationDateValid.value) {
    return;
  }
  await handleAddItem();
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
  if (editItemId.value && isEditAmountValid.value) {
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
        <button class="modal-button" @click="onClose">Lukk</button>
      </div>
      <h2 class="modal-title">{{itemThumbnail.name}}</h2>
        <div v-for="item in items" :key="item.id" class="storage-item">
          <template v-if="editItemId === item.id">
            <FormInput
              id="item-amount"
              :model-value="editedAmount"
              :label="amountText"
              type="number"
              min="0"
              size="small"
              :unit="itemThumbnail.unit"
              :placeholder="amountPlaceholder"
              :is-valid="isEditAmountValid"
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
          <div v-if="item.donorId && item.donorId != Number(userStore.householdId)">
            Donert av: {{ item.donorId }}
          </div>
          <div v-if="isOwner && (item.donorId == Number(userStore.householdId) || !item.donorId)" class="storage-item-actions">
            <template v-if="editItemId === item.id">
              <button class="small-modal-button" @click="handleEditItem">Lagre</button>
              <button class="small-modal-button" @click="handleCancelEditItem">Avbryt</button>
            </template>
            <template v-else>
              <button class="small-modal-button" @click="openEditItem(item)">Rediger</button>
            </template>
            <button class="small-modal-button" @click="handleDeleteItem(item)">Slett</button>
          </div>
        </div>
        <form @submit.prevent="handleSubmit" v-if="isOwner" class="add-item-form">
          <FormInput
            id="item-amount"
            :model-value="newItemAmount"
            :label="amountText"
            :required="true"
            type="number"
            min="0"
            :unit="itemThumbnail.unit"
            :placeholder="amountPlaceholder"
            :is-valid="isAmountValid"
            @update:model-value="(value) => (newItemAmount = value)"
          />
          <FormInput
            id="item-expiration-date"
            :model-value="newItemDate"
            :label="expirationDateText"
            type="date"
            :required="true"
            :placeholder="expirationDatePlaceholder"
            :is-valid="isExpirationDateValid"
            @update:model-value="(value) => (newItemDate = value)"
          />
          <button class="modal-button" type="submit">Legg til ny</button>
        </form>
      <template v-if="!groupId && isOwner">
        <button class="modal-button" @click="emit('delete', itemThumbnail)">Slett alt</button>
      </template>
    </div>
  </div>
</template>

<style scoped>

</style>
