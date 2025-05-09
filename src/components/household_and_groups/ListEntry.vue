<script setup lang="ts">

import { SquarePen, ArrowUpCircle } from 'lucide-vue-next';

defineProps({
  title: {
    type: String,
    required: true,
  },
  titleInfo: {
    type: String,
    default: '',
  },
  subTitle: {
    type: String,
    required: true,
  },
  isEditable: {
    type: Boolean,
    default: false,
  },
});


const emit = defineEmits(['remove', 'edit']);

</script>
<template>
  <div class="entry-container">
    <div class="entry-text">
      <div class="entry-title-container">
      <div id="entry-title" class="entry-title">{{ title }}
        <span v-if="titleInfo" id="entry-title-info" class="entry-title-info">{{ titleInfo }}</span>
      </div>
      <div class="buttons">

      <SquarePen role="button" id="edit-button" v-if="isEditable" @click="emit('edit')"
                 aria-label="Rediger"> Rediger </SquarePen>
      <button id="remove-button" v-if="isEditable" class="remove-button" @click="emit('remove')" aria-label="Remove member">
          X
      </button>
    </div>
      </div>
      <div id="entry-subtitle" class="entry-subtitle">{{ subTitle }}</div>
    </div>
    </div>

</template>

<style scoped>
.buttons {
  display: flex; /* Align buttons horizontally */
  gap: 1rem; /* Add spacing between buttons */
  align-items: center; /* Center align buttons vertically */
}
.remove-button {
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  background: none;
  border: none;
  color: var(--color-danger);
  font-size: 1.2rem;
  cursor: pointer;
  transition: color 0.2s ease;
}
</style>
