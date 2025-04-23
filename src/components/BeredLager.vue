<!-- src/components/BeredLager.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import IconClock from './icons/IconClock.vue';

interface Item {
  id: number;
  label: string;
  expirationDate: string;
}

const users = ref<Item[]>([]);
const products = ref<Item[]>([]);

onMounted(() => {
  users.value = [
    { id: 1, label: 'Bønner', expirationDate: '2025-12-01' },
    { id: 2, label: 'Ris', expirationDate: '2024-06-15' },
    { id: 3, label: 'Kylling', expirationDate: '2024-11-20' },
    { id: 4, label: 'Fisk', expirationDate: '2025-05-10' },
    { id: 5, label: 'Kjøtt', expirationDate: '2026-08-30' },
    { id: 6, label: 'Grønnsaker', expirationDate: '2024-09-25' },
    { id: 7, label: 'Frukt', expirationDate: '2025-07-18' },
  ];

  products.value = [
    { id: 1, label: 'Brannslukningsaparat', expirationDate: '2027-01-01' },
  ];
});
</script>

<template>
  <div class="container">
    <div class="column">
      <h1 class="section-title">Mat & Drikke</h1>
      <ul class="item-list">
        <li v-for="(item, index) in users" :key="index" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <span class="item-text">Utløpsdato: {{ item.expirationDate }}</span>
            <IconClock class="icon" />
          </div>
        </li>
      </ul>
    </div>
    <div class="column">
      <h1 class="section-title">Utstyr</h1>
      <ul class="item-list">
        <li v-for="(item, index) in products" :key="index" class="item">
          <div class="item-title">{{ item.label }}</div>
          <div class="item-info">
            <span class="item-text">Utløpsdato: {{ item.expirationDate }}</span>
            <IconClock class="icon" />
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
  border: 1px solid #ccc;
  border-radius: 1rem;
  padding: 1rem;
  background-color: #ffffff;
}

.section-title {
  font-size: 2rem;
  text-align: left;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #000000;
}

.item-list {
  list-style-type: none;
  padding: 0;
  color: var(--text-color);
}

.item {
  font-size: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid #ccc;
  color: var(--color-heading);
}

.item-title {
  text-align: left;
  font-weight: bold;
  font-size: 1rem;
  color: black;
}

.item-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: gray;
}

.item-text {
  flex: 1;
}

.icon {
  margin-left: 0.5rem;
}
</style>
