<!-- App.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import LagerListe from './LagerListe.vue';

interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
}

const users = ref<User[]>([]);
const products = ref<Product[]>([]);

onMounted(() => {
  users.value = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ];

  products.value = [
    { id: 1, title: 'Laptop' },
    { id: 2, title: 'Smartphone' },
  ];
});
</script>

<template>
  <h2>Mat & Drikke</h2>
  <LagerListe :items="users" :renderItem="user => user.name" />

  <h2>Utstyr</h2>
  <LagerListe :items="products" :renderItem="product => product.title" />
</template>
