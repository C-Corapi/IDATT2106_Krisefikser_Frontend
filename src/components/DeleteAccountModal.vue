<script setup lang="ts">
defineProps<{
  show: boolean;
}>()

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'confirm'): void;
}>();
</script>

<template>
  <div v-if="show" class="modal-overlay" @click.self="emit('close')">
    <div class="modal-content">
      <h4>Bekreft sletting</h4>
      <p>Er du sikker på at du vil slette kontoen din? Denne handlingen kan ikke angres.</p>
      <div class="modal-buttons">
        <button @click="emit('close')" class="cancel-button">Avbryt</button>
        <button @click="emit('confirm')" class="delete-button">Slett</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-buttons {
  display: flex;
  justify-content: space-around;
  margin-top: 2rem;
}

.cancel-button,
.delete-button {
  width: 120px;
  height: 40px;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
}

.cancel-button {
  background-color: var(--color-background-mute);
  color: var(--color-text);
}

.delete-button {
  background-color: var(--color-danger);
  color: var(--color-danger-text);
}

.delete-button:hover,
.cancel-button:hover {
  filter: brightness(var(--hover-brightness, 0.9));
}
</style>
