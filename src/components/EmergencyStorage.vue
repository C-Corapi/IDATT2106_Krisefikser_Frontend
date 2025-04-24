<script setup lang="ts">
import { ref, onMounted } from 'vue';
import StorageItemModal from './StorageItemModal.vue';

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

type Mode = 'view' | 'create';

const foodItems = ref<Item[]>([]);
const equipmentItems = ref<Item[]>([]);

const selectedItem = ref<Item | null>(null);
const modalMode = ref<Mode>('view');
const currentList = ref<'users' | 'products'>('users');

const openModal = (item: Item) => {
  selectedItem.value = item;
  modalMode.value = 'view';
};
const closeModal = () => {
  selectedItem.value = null;
};

const openNewItemModal = (type: 'users' | 'products') => {
  selectedItem.value = {
    id: -1,
    label: '',
    unit: 'kg',
    batches: []
  };
  modalMode.value = 'create';
  currentList.value = type;
};

const handleDeleteItem = () => {
  if (!selectedItem.value) return;
  const list = currentList.value === 'users' ? foodItems : equipmentItems;
  list.value = list.value.filter(i => i.id !== selectedItem.value!.id);
  closeModal();
};

const handleUpdateItem = (updated: Item) => {
  selectedItem.value = updated;
};

const handleSaveItem = (payload: Omit<Item, 'id'>) => {
  const list = currentList.value === 'users' ? foodItems : equipmentItems;
  const newId = Math.max(0, ...list.value.map(i => i.id)) + 1;
  list.value.push({ id: newId, ...payload });
  closeModal();
};

const getSoonestExpiry = (item: Item): string | null => {
  if (item.batches.length === 0) return null;
  return item.batches.reduce((earliest, b) =>
    new Date(b.expirationDate) < new Date(earliest.expirationDate) ? b : earliest
  ).expirationDate;
};

const isExpiringSoon = (dateStr: string): boolean => {
  const today = new Date();
  const expiry = new Date(dateStr);
  const diff = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diff <= 7 && diff >= 0;
};

const getTotalAmount = (item: Item): number => {
  return item.batches.reduce((sum, b) => sum + b.amount, 0);
};

const checklistSections = [
  {
    title: "Mat og Vann",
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
    title: "Varme og Lys",
    items: [
      "Varme klær og pledd, dyner eller soveposer.",
      "Fyrstikker og stearinlys.",
      "Ved – hvis du har vedovn eller peis.",
      "Gass- eller parafinovn som er beregnet for innendørs bruk.",
      "Avtale om overnatting.",
      "Lommelykter eller hodelykter som går på batterier, sveiv eller solceller."
    ]
  },
  {
    title: "Legemidler og Hygiene",
    items: [
      "Legemidler og førstehjelpsutstyr.",
      "Jodtabletter (gjelder barn og voksne under 40 år, gravide og ammende).",
      "Hygieneartikler som våtservietter, håndsprit, bleier, toalettpapir, bind og tamponger."
    ]
  }
];

onMounted(() => {
  foodItems.value = [
    {
      id: 1, label: 'Bønner', unit: 'kg',
      batches: [
        { id: 1, expirationDate: '2025-04-27', amount: 10 },
        { id: 2, expirationDate: '2024-04-28', amount: 3 }
      ]
    },
    {
      id: 2, label: 'Ris', unit: 'kg',
      batches: [
        { id: 1, expirationDate: '2024-06-15', amount: 5 }
      ]
    },
    {
      id: 3, label: 'Hermetiske tomater', unit: 'stk',
      batches: [
        { id: 1, expirationDate: '2024-12-01', amount: 6 },
        { id: 2, expirationDate: '2025-01-10', amount: 4 }
      ]
    },
    {
      id: 4, label: 'Makrell i tomat', unit: 'stk',
      batches: [
        { id: 1, expirationDate: '2025-05-10', amount: 12 },
        { id: 2, expirationDate: '2026-01-15', amount: 8 }
      ]
    }
  ];

  equipmentItems.value = [
    {
      id: 8, label: 'Brannslukningsapparat', unit: 'stk',
      batches: [
        { id: 1, expirationDate: '2027-01-01', amount: 1 }
      ]
    },
    {
      id: 9, label: 'Førstehjelpsskrin', unit: 'stk',
      batches: [
        { id: 1, expirationDate: '2026-08-12', amount: 1 }
      ]
    },
    {
      id: 10, label: 'Batterier AA', unit: 'stk',
      batches: [
        { id: 1, expirationDate: '2024-05-01', amount: 8 },
        { id: 2, expirationDate: '2025-07-01', amount: 12 }
      ]
    }
  ];
});

</script>

<template>
  <div class="container">
    <div class="column">
      <h1 class="section-title">Mat & Drikke</h1>
      <button class="button" @click="openNewItemModal('users')">Legg til ny</button>
      <ul class="item-list">
        <li v-for="item in foodItems" :key="item.id" class="item" @click="openModal(item)">
          <div class="item-title">{{ item.label }} </div>
          <div class="item-amount">{{ getTotalAmount(item) }} {{item.unit}}</div>
          <div v-if="getSoonestExpiry(item) && isExpiringSoon(getSoonestExpiry(item)!)" class="expiry-alert">
            Må byttes ut, utløpsdato: {{ getSoonestExpiry(item) }}
          </div>
        </li>
      </ul>
    </div>
    <div class="column">
      <h1 class="section-title">Utstyr</h1>
      <button class="button" @click="openNewItemModal('products')">Legg til ny</button>
      <ul class="item-list">
        <li v-for="item in equipmentItems" :key="item.id" class="item" @click="openModal(item)">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-amount">{{ getTotalAmount(item) }} {{item.unit}}</div>
          <div v-if="getSoonestExpiry(item) && isExpiringSoon(getSoonestExpiry(item)!)" class="expiry-alert">
            Må byttes ut, utløpsdato: {{ getSoonestExpiry(item) }}
          </div>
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
      @save-item="handleSaveItem"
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
  gap: 4rem;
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
