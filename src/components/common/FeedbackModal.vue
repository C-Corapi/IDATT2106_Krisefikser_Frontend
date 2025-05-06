```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';

// Define props with TypeScript interface
interface Props {
  message: string;
  type?: 'success' | 'error';
  duration?: number;
}

const props = defineProps<Props>();

// Define emits with TypeScript
const emit = defineEmits<{
  (e: 'close'): void;
}>();

const isVisible = ref<boolean>(false);

onMounted(() => {
  isVisible.value = true;
  // Use default duration of 3000 if not provided or invalid
  const timeoutDuration = props.duration && props.duration > 0 ? props.duration : 3000;
  setTimeout(() => {
    isVisible.value = false;
  }, timeoutDuration);
});

// Handle transition completion
const handleAfterLeave = (): void => {
  emit('close');
};

// Dismiss the snackbar
const dismiss = (): void => {
  isVisible.value = false;
};
</script>

<template>
  <transition name="fade-slide" @after-leave="handleAfterLeave">
    <div v-if="isVisible" :class="['snackbar', props.type || 'success']">
      <span>{{ props.message }}</span>
      <button class="close-btn" @click="dismiss">×</button>
    </div>
  </transition>
</template>

<style scoped>
.snackbar {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.75rem 1.5rem;
  border-radius: 1rem;
  min-width: 260px;
  min-height: 50px;
  max-height: 50vh;
  max-width: 90vw;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
  z-index: 9999;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  color: white;
}

.snackbar.success {
  background: green;
}

.snackbar.error {
  background: rgb(181, 0, 0);
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: inherit;
  cursor: pointer;
  margin-left: 1rem;
}

/* Transition classes */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateZ(20px);
}
</style>
```
