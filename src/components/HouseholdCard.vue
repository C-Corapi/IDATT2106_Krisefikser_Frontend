<script setup lang="ts">
import type { MemberRequest } from '@/types/dto/MemberRequest.ts';

const props = defineProps({

  cardTitle: {
    type: String,
    default: 'Kortet',
  },

  cardDescription: {
    type: String,
    default: 'Beskrivelse av kortet',
  },
});

const memberTypeOptions = [
  { value: 'ADULT', text: 'Voksen' },
  { value: 'CHILD', text: 'Barn' },
  { value: 'PET', text: 'Dyr' }
];

const emit = defineEmits(['removeMember']);

const handleRemoveMember = () => {
  console.log('Removing member...');
  emit('removeMember');
};
</script>

<template>
  <div class="member-card">
    <div class="member-info">
      <p class="member-name">{{ cardTitle }}</p>
      <p class="member-type">{{ cardDescription }}</p>
    </div>
    <button class="remove-button" @click="handleRemoveMember" aria-label="Remove member">
      ✕
    </button>
  </div>
</template>

<style scoped>
.member-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-white);
  border-radius: 8px;
  padding: 16px;
  margin: 8px 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s ease;
}

.member-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.member-info {
  display: flex;
  flex-direction: column;
}

.member-name {
  font-weight: bold;
  margin: 0;
}

.member-type {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 4px 0 0;
}

.remove-button {
  width: auto;
  height: auto;
  margin: 0 0 0 1rem;
  background: none;
  border: none;
  color: var(--color-danger);
  font-size: 1.2rem;
  cursor: pointer;
  transition: color 0.2s ease;
}

.remove-button:hover {
  color: var(--color-danger-hover);
}

.remove-button:focus {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
</style>
