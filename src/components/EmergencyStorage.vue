<script setup lang="ts">
import { ref, onMounted } from 'vue';
import StorageItemModal from './StorageItemModal.vue';
import { ItemCategory } from '@/types/ItemCategory.ts'
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts'
import type { NewItem } from '@/types/dto/NewItem.ts'
import { deleteAllItemsOfType, getAllItemsByType } from '@/api/storage.ts'

type Mode = 'view' | 'create';

const categoryMap = ref<Map<ItemCategory, ItemThumbnail[]>>(new Map())
const selectedItem = ref<ItemThumbnail | null | NewItem>(null);
const modalMode = ref<Mode>('view');

const openModal = (item: ItemThumbnail) => {
  selectedItem.value = item;
  modalMode.value = 'view';
};

const closeModal = () => {
  selectedItem.value = null;
};

const openNewItemModal = () => {
  selectedItem.value = {
    type: '',
    amount: 0,
    expirationDate: '',
  }
  modalMode.value = 'create';
};

const handleDeleteItem = async () => {
  if (selectedItem.value) {
    await deleteAllItemsOfType(selectedItem.value.type);
  }
  closeModal();
};

const handleUpdateItem = async (updated: ItemThumbnail) => {
  categoryMap.value = groupItemsByCategory(await getAllItemsByType())
  selectedItem.value = updated;
};

function groupItemsByCategory(items: ItemThumbnail[]): Map<ItemCategory, ItemThumbnail[]> {
  const categoryMap = new Map<ItemCategory, ItemThumbnail[]>();

  for (const item of items) {
    const categoryItems = categoryMap.get(item.category) ?? [];
    categoryItems.push(item);
    categoryMap.set(item.category, categoryItems);
  }

  return categoryMap;
}

const checklistSections = [
  {
    title: "Mat og Drikke",
    items: [
      "Rent drikkevann lagret på kanner eller flasker (20L per person).",
      "Mat som tåler lagring i romtemperatur (nok til 7 dager).",
      "Grill, kokeapparat eller stormkjøkken.",
      "Ekstra gassbeholder eller brennstoff.",
      "Mat og vann til kjæledyr.",
      "Litt kontanter og flere betalingskort."
    ]
  },
  {
    title: "Informasjon",
    items: [
      "DAB-radio som går på batterier, sveiv eller solceller.",
      "Batterier og ladet batteribank.",
      "Liste på papir med viktige telefonnummer som for eksempel nødnummer, legevakt, veterinær, familie, venner og naboer."
    ]
  },
  {
    title: "Legemidler og Hygiene",
    items: [
      "Legemidler og førstehjelpsutstyr.",
      "Jodtabletter (gjelder barn og voksne under 40 år, gravide og ammende).",
      "Hygieneartikler som våtservietter, håndsprit, bleier, toalettpapir, bind og tamponger."
    ]
  },
  {
    title: "Varme og Lys",
    items: [
      "Varme klær og pledd, dyner eller soveposer.",
      "Fyrstikker og stearinlys.",
      "Ved – hvis du har vedovn eller peis.",
      "Gass- eller parafinovn som er beregnet for innendørs bruk.",
      "Lommelykter eller hodelykter som går på batterier, sveiv eller solceller."
    ]
  }
];

onMounted(() => {
  const items: ItemThumbnail[] = [
    {
      type: 'Eplejuice',
      amount: 2,
      unit: 'liter',
      category: ItemCategory.MAT_OG_DRIKKE,
    },
    {
      type: 'Brød',
      amount: 1,
      unit: 'stk',
      category: ItemCategory.MAT_OG_DRIKKE,
    },
    {
      type: 'Kokeapparat',
      amount: 1,
      unit: 'stk',
      category: ItemCategory.UTSTYR,
    },
    {
      type: 'Vannflaske',
      amount: 3,
      unit: 'stk',
      category: ItemCategory.UTSTYR,
    },
  ];
  categoryMap.value = groupItemsByCategory(items);
});

</script>

<template>
  <div class="container">
    <div class="column">
      <h1 class="section-title">Mat & Drikke</h1>
      <button class="button" @click="openNewItemModal()">Legg til ny</button>
      <ul class="item-list">
        <li v-for="item in categoryMap.get(ItemCategory.MAT_OG_DRIKKE)" class="item" @click="openModal(item)">
          <div class="item-title">{{ item.type }} </div>
          <div class="item-amount">{{ item.amount }} {{item.unit}}</div>
        </li>
      </ul>
    </div>
    <div class="column">
      <h1 class="section-title">Utstyr</h1>
      <button class="button" @click="openNewItemModal()">Legg til ny</button>
      <ul class="item-list">
        <li v-for="item in categoryMap.get(ItemCategory.UTSTYR)" class="item" @click="openModal(item)">
          <div class="item-title">{{ item.type }}</div>
          <div class="item-amount">{{ item.amount }} {{item.unit}}</div>
        </li>
      </ul>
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

    <StorageItemModal
      :item="selectedItem"
      :mode="modalMode"
      @close="closeModal"
      @delete-item="handleDeleteItem"
      @update:item="handleUpdateItem"
    />

  </div>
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

.column {
  display: flex;
  flex-direction: column;
  margin: 1rem;
  width: 33%;
  border: 1px solid var(--color-border, #ccc);
  border-radius: 1rem;
  padding: 1rem;
  background-color: var(--color-background-soft, #f5f5f5);
}

.section-title {
  font-size: 2rem;
  text-align: left;
  font-weight: bold;
  margin-bottom: 1rem;
  color: var(--color-heading, #333);
}

.item-list {
  list-style-type: none;
  padding: 0;
  color: var(--color-heading, #333);
}

.item {
  font-size: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid var(--color-border, #ccc);
  color: var(--color-heading, #333);
  position: relative;
  cursor: pointer;
}

.item-title {
  text-align: left;
  font-weight: bold;
  font-size: 1rem;
  color: var(--color-heading, #333);
}

.expiry-alert {
  color: red;
  font-size: 0.8rem;
}

.button {
  width: 100%;
}

.checklist {
  margin-top: 0.5rem;
}

.checklist h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: var(--color-orange);
}

.checklist-items {
  list-style-type: none;
  padding-left: 0;
  margin-top: 0.5rem;
}

.checklist-items li {
  color: var(--color-blue);
  margin-bottom: 0.5rem;
  line-height: 1.4;
  display: flex;
  align-items: center;
}

.checklist input[type="checkbox"] {
  margin-right: 0.5rem;
}
</style>
