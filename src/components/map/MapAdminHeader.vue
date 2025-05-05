<script setup lang="ts">
import { defineEmits } from 'vue'
import { Shield, Plus } from 'lucide-vue-next';

const emit = defineEmits<{
  (e: 'create-marker'): void;
  (e: 'create-event'): void;
}>()
</script>

<template>
  <header class="admin-header">
    <div class="admin-logo">
      <Shield class="admin-icon" />
      <span class="admin-title">Adminpanel</span>
    </div>

    <nav class="admin-nav">
      <button class="admin-btn" @click="$emit('create-marker')">
        <Plus class="icon" /> Legg til markør
      </button>

      <button class="admin-btn" @click="$emit('create-event')">
        <Plus class="icon" /> Legg til hendelse
      </button>
    </nav>
  </header>
</template>

<style scoped>
.admin-header {
  width: 100%;
  height: 70px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-heading);
  padding: 0 1.5rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.admin-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--color-header-text);
  font-size: 1.25rem;
  font-weight: 600;
}

.admin-icon {
  width: 24px;
  height: 24px;
}

.admin-nav {
  display: flex;
  gap: 1rem;
  padding: 0.5rem;
}

.admin-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-orange);
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: 0;
}

.admin-btn:hover {
  background-color: darkorange;
}

.icon {
  width: 18px;
  height: 18px;
}
</style>
