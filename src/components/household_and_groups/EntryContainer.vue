<script setup lang="ts">

import Pencil, { SquarePen } from 'lucide-vue-next';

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
      <div class="entry-title">{{ title }}
        <span v-if="titleInfo" class="entry-title-info">{{ titleInfo }}</span>
      </div>
      <div class="buttons">

      <SquarePen v-if="isEditable" style="color: black;" @click="emit('edit')" > Edit </SquarePen>
      <button v-if="isEditable" class="remove-button" @click="emit('remove')" aria-label="Remove member">
          ✕
      </button>
    </div>
      </div>
      <div class="entry-subtitle">{{ subTitle }}</div>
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
