<script setup lang="ts">
import { ref, computed } from 'vue';
import type { ItemThumbnail } from '@/types/ItemThumbnail';
import type { Item } from '@/types/Item';


const props = defineProps({
  category: {
    type: String,
    required: true,
  },
  items: {
    type: Array as () => Array<ItemThumbnail>,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['openModal', 'openNewItemModal']);

const openNewItemModal = () => {
  emit('openNewItemModal');
};
const openModal = (item: ItemThumbnail) => {
  emit('openModal', item);
};

</script>

<template>
  <div class="column">
    <h1 class="section-title">{{ category }}</h1>
    <button v-if=isAdmin class="button" @click="isAdmin ? openNewItemModal() : null">Legg til ny</button>
    <ul class="item-list">
      <li
        v-for="item in items"
        class="item"
        :key="item.name"
        @click="openModal(item)"
      >
        <div class="item-title">{{ item.name }}</div>
        <div class="item-amount">{{ item.amount }} {{ item.unit }}</div>
      </li>
    </ul>
  </div>
</template>

<style scoped>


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

.checklist input[type='checkbox'] {
  margin-right: 0.5rem;
}
</style>
