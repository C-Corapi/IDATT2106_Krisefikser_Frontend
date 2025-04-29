<script setup lang="ts">
import { ref, watch } from 'vue'
import { CircleX, Trash2, Pencil, Save } from 'lucide-vue-next';

interface User {
  value: { id: number; firstName: string; lastName: string; email: string; };
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface NewMember {
  email: string;
}

const props = defineProps<{
  user: User | null
  newMember: NewMember
  mode: 'view' | 'create'
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'delete-user'): void
  (e: 'update:user', user: NewMember): void
}>()

const newMember = ref<NewMember>({ email: '' })

watch(
  () => props.user,
  (newMember) => {
    if (newMember) {
      newMember.value = { ...newMember }
    }
  },
  { immediate: true }
)
</script>

<template>
  <div v-if="props.user" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <button class="button" @click="emit('close')">
          <CircleX :size="40" />
        </button>
      </div>

      <h2 class="modal-title">
        {{ mode === 'create' ? 'Legg til nytt medlem' : props.user.firstName }}
      </h2>

      <!-- VIEW MODE -->
      <div v-if="mode === 'view'">
        <div class="batch-display">
          <span>{{ props.user.firstName }}</span>
          <span>{{ props.user.lastName }}</span>
          <span>{{ props.user.email }}</span>
          <button class="button" @click="emit('delete-user')">
            <Trash2 :size="20" />
          </button>
          <button class="button" @click="emit('update:user', newMember)">
            <Pencil :size="20" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-content {
    position: relative;
    background: var(--vt-c-white);
    padding: 2rem;
    border-radius: 1rem;
    width: 800px;
    max-width: 90%;
    text-align: center;
    color: var(--color-text);
  }

  .modal-header {
    position: absolute;
    top: 1rem;
    right: 1rem;
  }

  .modal-title {
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--color-orange);
    margin-bottom: 1rem;
  }

  .batch-display {
    display: flex;
    margin: 1rem 0;
    font-size: 1.2rem;
    border-bottom: 1px solid var(--color-border);
    padding-bottom: 0.5rem;
    justify-content: space-around;
    align-items: center;
  }

  .input {
    margin: 0.5rem;
    padding: 0.4rem 0.6rem;
    border: 1px solid var(--color-border);
    border-radius: 5px;
    background-color: var(--color-background-mute);
    color: var(--color-text);
  }

  .button {
    cursor: pointer;
    transition: filter 0.2s;
    color: var(--color-blue);
    background: transparent;
    border: none;
    width: 5rem;
  }

  .button:hover {
    color: var(--color-border-hover);
  }

  .validation-message {
    color: red;
    margin-top: 0.5rem;
    font-size: 0.9rem;
  }

</style>
