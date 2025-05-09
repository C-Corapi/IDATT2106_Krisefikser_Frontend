<script setup lang="ts">
import { defineEmits } from 'vue'
import { Shield, Plus } from 'lucide-vue-next';

const emit = defineEmits<{
  (e: 'create-marker'): void;
  (e: 'create-event'): void;
}>()
</script>

<template>
  <div class="admin-header">
    <div class="admin-logo">
      <Shield class="admin-icon" />
      <span class="admin-title">Adminpanel</span>
    </div>

    <nav class="admin-nav" aria-label="Legg til nytt nøkkelsted">
      <button class="admin-btn" @click="emit('create-marker')">
        <Plus class="icon" /> Legg til nøkkelsted
      </button>

      <button class="admin-btn" @click="emit('create-event')" aria-label="Legg til ny faretilstand">
        <Plus class="icon" /> Legg til faretilstand
      </button>
    </nav>
  </div>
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
  all: unset;
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  text-decoration: none;
  padding: 20px 20px;
  transition: all 0.2s ease;
  gap: 0.5rem;
  font-size: 16px;
  position: relative;
  color: var(--color-header-text);
  background: none;
  border: none;
  cursor: pointer;
}

.admin-btn:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background-color: gray;
  transition: width 0.2s ease;
  pointer-events: none;
}

.admin-btn:hover:after {
  width: 90%;
}

.icon {
  width: 18px;
  height: 18px;
}

@media (max-width: 600px) {
  .admin-header {
    flex-direction: column;
    align-items: stretch;
    padding: 0.5rem 1rem;
    height: auto;
  }

  .admin-logo {
    justify-content: center;
  }

  .admin-nav {
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: center;
  }

  .admin-btn {
    width: 100%;
    padding: 0.5rem;
    font-size: 0.9rem;
    justify-content: center;
  }

  .icon {
    width: 16px;
    height: 16px;
  }
}
</style>
