<template>
  <div class="time-editor">
    <label>
      Starttid
      <input
        type="datetime-local"
        :value="start"
        @input="$emit('update:start', ($event.target as HTMLInputElement)?.value || '')"
      />
    </label>
    <label>
      Sluttid
      <input
        type="datetime-local"
        :value="end"
        @input="$emit('update:end', ($event.target as HTMLInputElement)?.value || '')"
      />
    </label>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  start: string;
  end: string;
}>();

defineEmits<{
  (e: 'update:start', value: string): void;
  (e: 'update:end', value: string): void;
}>();
</script>

<style scoped>
.time-editor {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
label {
  display: flex;
  flex-direction: column;
  color: white;
  font-weight: bold;
}
input {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  background-color: #222;
  color: white;
}
</style>
