<!-- filepath: src/components/Modal.vue -->
<template>
  <div class="modal-overlay" v-if="visible">
    <div class="modal">
        <h2 class="alert-title">{{ title }}</h2>
      <div class="modal-body">
        <p>{{ description }}</p>
      </div>
      <div class="modal-footer">
        <button v-if=confirmText @click="confirmModal">{{ confirmText }}</button>
        <button class="close-button" @click="closeModal">{{ closeText }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  title: String,
  description: String,
  visible: Boolean,
  closeText: String,
  confirmText: {
    type: String,
    required: false
  }
});

const emit = defineEmits(['close', 'confirm']);

const closeModal = () => {
  emit('close');
};
const confirmModal = () => {
  emit('confirm');
};
</script>

<style scoped>

.alert-title {
  font-size: 2rem;
  margin-bottom: 10px;

}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10; /* Ensure this is higher than other elements */

}

.modal {
  background-color: var(--color-background);
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  text-align: center;
  z-index: 1000;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.5rem;
}

.modal-body {
  margin: 20px 0;
}

.close-button {
  background-color: var(--color-heading);
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}


</style>
