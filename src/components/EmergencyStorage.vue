<!-- src/components/BeredLager.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import IconClock from './icons/IconClock.vue';
// Placeholder for quantity icon; replace with actual icon component
// import IconQuantity from './icons/IconQuantity.vue';

interface Item {
  id: number;
  label: string;
  expirationDate: string;
  amount: number;
  unit: string;
}

const users = ref<Item[]>([]);
const products = ref<Item[]>([]);

// Track which item's dropdown is open
const activeDropdown = ref<number | null>(null);

onMounted(() => {
  users.value = [
    { id: 1, label: 'Bønner', expirationDate: '2025-12-01', amount: 10, unit: 'kg' },
    { id: 2, label: 'Ris', expirationDate: '2024-06-15', amount: 5, unit: 'kg' },
    { id: 3, label: 'Kylling', expirationDate: '2024-11-20', amount: 3, unit: 'kg' },
    { id: 4, label: 'Fisk', expirationDate: '2025-05-10', amount: 2, unit: 'kg' },
    { id: 5, label: 'Kjøtt', expirationDate: '2026-08-30', amount: 4, unit: 'kg' },
    { id: 6, label: 'Grønnsaker', expirationDate: '2024-09-25', amount: 8, unit: 'kg' },
  ];

  products.value = [
    { id: 8, label: 'Brannslukningsaparat', expirationDate: '2027-01-01', amount: 1, unit: 'null'},
  ];
});

// Generate a unique ID for new items
const generateUniqueId = (items: Item[]): number => {
  return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
};

// Add a new item to the specified list
const addItem = (type: 'users' | 'products') => {
  const label = prompt('Enter item label:');
  const expirationDate = prompt('Enter expiration date (YYYY-MM-DD):');
  const amountInput = prompt('Enter amount:');
  const unit = prompt('Enter unit (e.g., kg, liters):') || 'unit'; 

  if (label && expirationDate && amountInput) {
    const amount = parseInt(amountInput);
    if (isNaN(amount) || amount < 0) {
      alert('Amount must be a non-negative number');
      return;
    }

    const newItem: Item = {
      id: generateUniqueId(type === 'users' ? users.value : products.value),
      label,
      expirationDate,
      amount,
      unit
    };

    if (type === 'users') {
      users.value.push(newItem);
    } else {
      products.value.push(newItem);
    }
  }
};

// Toggle dropdown for a specific item
const toggleDropdown = (id: number) => {
  activeDropdown.value = activeDropdown.value === id ? null : id;
};

// Handle DELETE action
const deleteItem = (id: number, type: 'users' | 'products') => {
  if (type === 'users') {
    users.value = users.value.filter(item => item.id !== id);
  } else {
    products.value = products.value.filter(item => item.id !== id);
  }
  activeDropdown.value = null;
};

// Handle EDIT action
const editItem = (id: number, type: 'users' | 'products') => {
  const newLabel = prompt('Enter new label:');
  const newDate = prompt('Enter new expiration date (YYYY-MM-DD):');
  const newAmount = prompt('Enter new amount:');
  if (newLabel && newDate && newAmount) {
    const amount = parseInt(newAmount);
    if (isNaN(amount) || amount < 0) {
      alert('Amount must be a non-negative number');
      return;
    }
    if (type === 'users') {
      const item = users.value.find(item => item.id === id);
      if (item) {
        item.label = newLabel;
        item.expirationDate = newDate;
        item.amount = amount;
      }
    } else {
      const item = products.value.find(item => item.id === id);
      if (item) {
        item.label = newLabel;
        item.expirationDate = newDate;
        item.amount = amount;
      }
    }
  }
  activeDropdown.value = null;
};
</script>

<template>
  <div class="container">
    <div class="column">
      <h1 class="section-title">Mat & Drikke</h1>
      <button class="button" @click="addItem('users')">Legg til</button>
      <ul class="item-list">
        <li v-for="item in users" :key="item.id" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <div class="info-group">
              <div class="info-content">
                <IconClock class="icon" />
                <span class="item-text">{{ item.expirationDate }}</span>
              </div>
            </div>
            <div class="info-group">
              <div class="info-content">
                <span class="icon icon-quantity">📏</span>
                <span class="item-text">{{ item.amount }} {{ item.unit }}</span>
              </div>
              <div class="dropdown">
                <button class="dropdown-button" @click="toggleDropdown(item.id)">⋮</button>
                <div v-if="activeDropdown === item.id" class="dropdown-menu">
                  <button class="dropdown-item" @click="editItem(item.id, 'users')">Endre</button>
                  <button class="dropdown-item" @click="deleteItem(item.id, 'users')">Slett</button>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
    <div class="column">
      <h1 class="section-title">Utstyr</h1>
      <button class="button" @click="addItem('products')">Legg til</button>
      <ul class="item-list">
        <li v-for="item in products" :key="item.id" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <div class="info-group">
              <div class="info-content">
                <IconClock class="icon" />
                <span class="item-text">{{ item.expirationDate }}</span>
              </div>
            </div>
            <div class="info-group">
              <div class="info-content">
                <span class="icon icon-quantity">📏</span>
                <span class="item-text">{{ item.amount }} {{ item.unit }}</span>
              </div>
              <div class="dropdown">
                <button class="dropdown-button" @click="toggleDropdown(item.id)">⋮</button>
                <div v-if="activeDropdown === item.id" class="dropdown-menu">
                  <button class="dropdown-item" @click="editItem(item.id, 'products')">Endre</button>
                  <button class="dropdown-item" @click="deleteItem(item.id, 'products')">Slett</button>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: flex-start;
}

.button {
  width: 100%;
}

.column {
  display: flex;
  flex-direction: column;
  width: 300px;
  border: 1px solid var(--color-border, #ccc);
  border-radius: 1rem;
  padding: 1rem;
  background-color: var(--color--background-soft, #f5f5f5);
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
}

.item-title {
  text-align: left;
  font-weight: bold;
  font-size: 1rem;
  color: var(--color-heading, #333);
}

.item-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 0.9rem;
  color: var(--color-heading, #333);
}

.info-group {
  display: grid;
  grid-template-columns: 1fr auto; /* First column for icon+text, second for button */
  width: 100%;
  align-items: center;
}

.info-content {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* Space between icon and text */
}

.icon {
  width: 16px;
  height: 16px;
}

.icon-quantity {
  font-size: 16px;
}

.dropdown {
  display: inline-flex;
  align-items: center;
}

.dropdown-button {
  background: var(--color-background, #fff);
  border: 1px solid var(--color-border, #ccc);
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  color: var(--color-text, #333);
  border-radius: 3px;
  line-height: 1;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: 100%;
  background-color: var(--color-background, #fff);
  border: 1px solid var(--color-border, #ccc);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  z-index: 10;
  min-width: 100px;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 0.5rem 1rem;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--color-text, #333);
}

.dropdown-item:hover {
  background-color: var(--color-background-soft, #f0f0f0);
}
</style>
