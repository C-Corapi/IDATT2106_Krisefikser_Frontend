<script setup lang="ts">
import { ref, computed } from 'vue';
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
import type { Item } from '@/types/Item.ts';
import router from '@/router';
import { Underline } from 'lucide-vue-next';


const props = defineProps({
  title: {
    type: String,
    default: '',
    required: false,
  },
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
  isClickable: {
    type: Boolean,
    default: false,
  },
});

const expiredWarning = (item: ItemThumbnail) : string => {
  const today = new Date();
  const expirationDate = new Date(item.firstExpirationDate);
  if (expirationDate < today) {
    return 'Utgått';
  } else {
    const timeDiff = expirationDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    if (daysDiff <= 7) {
      return `Utgår om ${daysDiff} dager`;
    }
    return '';
  }
};

const emit = defineEmits(['openModal', 'openNewItemModal']);

const openNewItemModal = () => {
  emit('openNewItemModal');
};
const openModal = (item: ItemThumbnail) => {
  emit('openModal', item);
};

const routeToStorage = () => {
  router.push({ path: '/storage' });
};

</script>

<template>
  <div class="list-container" :class="{'clickable': isClickable}" @click="isClickable ? routeToStorage() : null">
    <h1 class="section-title">{{ title }}</h1>
    <h2 v-if="isClickable" class="underline" @click="routeToStorage()">
      Trykk for å se hele beredskapslageret
    </h2>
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
        <div class="item-expiration">
          <span v-if="expiredWarning(item)" class="expired-warning">
            {{ expiredWarning(item) }}
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>

.clickable {
  cursor: pointer;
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
  font-size: clamp(0.8rem, 2.5vw, 1rem);
  padding: clamp(0.25rem, 1vw, 0.5rem);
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
