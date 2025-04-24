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
  amount: number; // New property for item quantity
}

const users = ref<Item[]>([]);
const products = ref<Item[]>([]);

// Track which item's dropdown is open
const activeDropdown = ref<number | null>(null);

onMounted(() => {
  users.value = [
    { id: 1, label: 'Bønner', expirationDate: '2025-12-01', amount: 10 },
    { id: 2, label: 'Ris', expirationDate: '2024-06-15', amount: 5 },
    { id: 3, label: 'Kylling', expirationDate: '2024-11-20', amount: 3 },
    { id: 4, label: 'Fisk', expirationDate: '2025-05-10', amount: 2 },
    { id: 5, label: 'Kjøtt', expirationDate: '2026-08-30', amount: 4 },
    { id: 6, label: 'Grønnsaker', expirationDate: '2024-09-25', amount: 8 },
    { id: 7, label: 'Frukt', expirationDate: '2025-07-18', amount: 6 },
  ];

  products.value = [
    { id: 8, label: 'Brannslukningsaparat', expirationDate: '2027-01-01', amount: 1 },
  ];
});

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
  activeDropdown.value = null; // Close dropdown after action
};

// Handle EDIT action (prompt for new label, date, and amount)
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
  activeDropdown.value = null; // Close dropdown after action
};
</script>

<template>
  <div class="container">
    <div class="column">
      <h1 class="section-title">Mat & Drikke</h1>
      <ul class="item-list">
        <li v-for="(item, index) in users" :key="item.id" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <div class="info-group">
              <IconClock class="icon" />
              <span class="item-text">{{ item.expirationDate }}</span>
            </div>
            <div class="info-group">
              <!-- Replace with actual IconQuantity component when available -->
              <span class="icon icon-quantity">📏</span>
              <span class="item-text">{{ item.amount }} stk</span>
            </div>
            <div class="dropdown">
              <button class="dropdown-button" @click="toggleDropdown(item.id)">⋮</button>
              <div v-if="activeDropdown === item.id" class="dropdown-menu">
                <button class="dropdown-item" @click="editItem(item.id, 'users')">Endre</button>
                <button class="dropdown-item" @click="deleteItem(item.id, 'users')">Slett</button>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
    <div class="column">
      <h1 class="section-title">Utstyr</h1>
      <ul class="item-list">
        <li v-for="(item, index) in products" :key="item.id" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <div class="info-group">
              <IconClock class="icon" />
              <span class="item-text">{{ item.expirationDate }}</span>
            </div>
            <div class="info-group">
              <!-- Replace with actual IconQuantity component when available -->
              <span class="icon icon-quantity">📏</span>
              <span class="item-text">{{ item.amount }} stk</span>
            </div>
            <div class="dropdown">
              <button class="dropdown-button" @click="toggleDropdown(item.id)">⋮</button>
              <div v-if="activeDropdown === item.id" class="dropdown-menu">
                <button class="dropdown-item" @click="editItem(item.id, 'products')">Endre</button>
                <button class="dropdown-item" @click="deleteItem(item.id, 'products')">Slett</button>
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

.column {
  display: flex;
  flex-direction: column;
  width: 300px;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 1rem;
  background-color: var(--color--background-soft);
}

.section-title {
  font-size: 2rem;
  text-align: left;
  font-weight: bold;
  margin-bottom: 1rem;
  color: var(--color-heading);
}

.item-list {
  list-style-type: none;
  padding: 0;
  color: var(--color-heading);
}

.item {
  font-size: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-heading);
}

.item-title {
  text-align: left;
  font-weight: bold;
  font-size: 1rem;
  color: var(--color-heading);
}

.item-info {
  display: flex;
  flex-direction: column; /* Changed to column to stack expiration and amount */
  align-items: flex-start; /* Align items to the left */
  font-size: 0.9rem;
  color: var(--color-heading);
  gap: 0.5rem; /* Space between expiration and amount rows */
}

.info-group {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* Space between icon and text */
}

.icon {
  /* Ensure consistent icon sizing */
  width: 16px;
  height: 16px;
}

.icon-quantity {
  /* Placeholder styling for quantity icon */
  font-size: 16px; /* Match icon size */
}

.dropdown {
  position: absolute;
  right: 0;
  top: 0; /* Align with the top of item-info */
  display: inline-block;
}

.dropdown-button {
  background: var(--color-background);
  border: var(--color-border);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  color: var(--color-title);
}

.dropdown-menu {
  position: absolute;
  right: 0;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  z-index: 10;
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
  color: var(--color-text);
}

.dropdown-item:hover {
  background-color: var(--color-background-soft);
}
</style>
