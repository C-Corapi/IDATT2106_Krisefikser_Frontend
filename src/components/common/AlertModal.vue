<!-- filepath: src/components/Modal.vue -->
<script setup lang="ts">
defineProps({
  title: String,
  description: String,
  visible: Boolean,
  confirmText: {
    type: String,
    required: false
  }
});

const closeText = "Lukk";

const emit = defineEmits(['close', 'confirm']);

const closeModal = () => {
  emit('close');
};
const confirmModal = () => {
  emit('confirm');
};


</script>

<template>
  <div class="modal-overlay" v-if="visible">
    <div class="modal-content">
      <h4>{{ title }}</h4>
      <div class="modal-content">
        <p>{{ description }}</p>
      </div>
      <div class="modal-footer">
        <button @click="closeModal">{{ closeText }}</button>
        <button v-if=confirmText @click="confirmModal">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>

.alert-title {
  font-size: 2rem;
  margin-bottom: 10px;

}

.modal-overlay {
  z-index: 10;

}

.modal-content {
  z-index: 1000;
}
</style>
