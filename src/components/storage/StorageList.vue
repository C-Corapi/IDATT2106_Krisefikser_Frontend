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
    <h2 class="section-title">{{ title }}</h2>
    <p
      v-if="isClickable"
      class="underline"
      role="link"
      tabindex="0"
      @click="routeToStorage()"
      @keydown.enter="routeToStorage()"
      @keydown.space.prevent="routeToStorage()"
    >
      Trykk for å se hele beredskapslageret
    </p>
    <button v-if=isAdmin class="button" @click="isAdmin ? openNewItemModal() : null">Legg til ny</button>
    <ul class="item-list">
      <li
        v-for="item in items"
        :key="item.name"
        class="item"
      >
        <button
          class="item-button"
          @click="openModal(item)"
          @keydown.enter="openModal(item)"
          @keydown.space.prevent="openModal(item)"
          :aria-label="`${item.name}, ${item.amount} ${item.unit}${expiredWarning(item) ? ', ' + expiredWarning(item) : ''}`"
        >
          <span class="item-title">{{ item.name }}</span>
          <span class="item-amount">{{ item.amount }} {{ item.unit }}</span>
          <span class="item-expiration" v-if="expiredWarning(item)">
        {{ expiredWarning(item) }}
      </span>
        </button>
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

.item-button {
  all: unset;
  display: flex;
  flex-direction: column;
  width: 100%;
  text-align: left;
  cursor: pointer;
}

</style>
