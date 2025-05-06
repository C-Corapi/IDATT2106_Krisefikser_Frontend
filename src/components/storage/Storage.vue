<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
import StorageList from '@/components/storage/StorageList.vue';
import type { NewItem } from '@/types/dto/NewItem.ts'
import CreateItemModal from '@/components/storage/CreateItemModal.vue'
import {
  addItem,
  deleteAllItemsOfType,
  getAllItemsCategorized,
  getAllUnits
} from '@/api/apiStorage.ts'
import ViewItemModal from '@/components/storage/ViewItemModal.vue'

const props = defineProps({
  isOwner: {
    type: Boolean,
    default: false,
  },
  groupId: {
    type: Number,
    default: null,
  },
})

const foodItems = ref<ItemThumbnail[]>([]);
const equipmentItems = ref<ItemThumbnail[]>([]);
const selectedItem = ref<ItemThumbnail>({} as ItemThumbnail);
const selectedCategory = ref<string>('');
const units = ref<string[]>([]);
const newItemModalOpen = ref(false);
const viewItemModalOpen = ref(false);

const openViewModal = (item: ItemThumbnail) => {
  selectedItem.value = item
  viewItemModalOpen.value = true
}

const openNewItemModal = (category: string) => {
  selectedCategory.value = category
  newItemModalOpen.value = true
}

const closeViewModal = () => {
  viewItemModalOpen.value = false
}

const closeNewItemModal = () => {
  newItemModalOpen.value = false
}

const handleCreateItem = async (item: NewItem) => {
  await addItem(item, props.groupId);
  await updateItems();
}

const handleUpdateItem = async () => {
  [foodItems.value, equipmentItems.value] = await getAllItemsCategorized();
}

const handleDelete = async (item: ItemThumbnail) => {
  if (!props.groupId) {
    await deleteAllItemsOfType(item.name);
    await updateItems();
    closeViewModal();
  }
}

const updateItems = async () => {
  [foodItems.value, equipmentItems.value] = await getAllItemsCategorized();
}

onMounted(async () => {
  units.value = await getAllUnits();
  await updateItems();
})

const checklistSections = [
  {
    title: 'Mat og Drikke',
    items: [
      'Rent drikkevann lagret på kanner eller flasker (20L per person).',
      'Mat som tåler lagring i romtemperatur (nok til 7 dager).',
      'Grill, kokeapparat eller stormkjøkken.',
      'Ekstra gassbeholder eller brennstoff.',
      'Mat og vann til kjæledyr.',
      'Litt kontanter og flere betalingskort.',
    ],
  },
  {
    title: 'Informasjon',
    items: [
      'DAB-radio som går på batterier, sveiv eller solceller.',
      'Batterier og ladet batteribank.',
      'Liste på papir med viktige telefonnummer som for eksempel nødnummer, legevakt, veterinær, familie, venner og naboer.',
    ],
  },
  {
    title: 'Legemidler og Hygiene',
    items: [
      'Legemidler og førstehjelpsutstyr.',
      'Jodtabletter (gjelder barn og voksne under 40 år, gravide og ammende).',
      'Hygieneartikler som våtservietter, håndsprit, bleier, toalettpapir, bind og tamponger.',
    ],
  },
  {
    title: 'Varme og Lys',
    items: [
      'Varme klær og pledd, dyner eller soveposer.',
      'Fyrstikker og stearinlys.',
      'Ved – hvis du har vedovn eller peis.',
      'Gass- eller parafinovn som er beregnet for innendørs bruk.',
      'Lommelykter eller hodelykter som går på batterier, sveiv eller solceller.',
    ],
  },
]
</script>

<template>
  <div class="container">
    <StorageList
      :title="'Mat og Drikke'"
      :items="foodItems"
      :is-admin="isOwner"
      :category="'MAT_OG_DRIKKE'"
      @open-modal="openViewModal"
      @open-new-item-modal="openNewItemModal('MAT_OG_DRIKKE')"
    />
    <StorageList
      :title="'Utstyr'"
      :items="equipmentItems"
      :is-admin="isOwner"
      :category="'UTSTYR'"
      @open-modal="openViewModal"
      @open-new-item-modal="openNewItemModal('UTSTYR')"
    />
  </div>
  <div class="column">
    <h1 class="section-title">Sjekkliste</h1>
    <div class="checklist">
      <div v-for="(section, index) in checklistSections" :key="index">
        <h3>{{ section.title }}</h3>
        <ul class="checklist-items">
          <li v-for="(item, i) in section.items" :key="i">
            <input type="checkbox" :id="'item' + index + '-' + i" />
            <label :for="'item' + index + '-' + i">{{ item }}</label>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <CreateItemModal :category="selectedCategory" :units="units" :is-open="newItemModalOpen" @close="closeNewItemModal" @create="handleCreateItem" />
  <ViewItemModal :item-thumbnail="selectedItem" :is-open="viewItemModalOpen" :is-owner="isOwner" @close="closeViewModal" @update-item="handleUpdateItem" @delete="handleDelete" />
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  gap: 2rem;
  margin: 1rem;
}
</style>
