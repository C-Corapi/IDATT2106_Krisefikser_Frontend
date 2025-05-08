<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  text: string
}>()

const open = ref(false)
const position = ref({ x: 0, y: 0 })

function showModalAtCursor(event: MouseEvent) {
  position.value = { x: event.clientX, y: event.clientY }
  open.value = true
}


const formattedText = computed(() => props.text.replace(/\n/g, '<br>'))

</script>

<template>
  <div class="info-modal">
    <button
      @click="showModalAtCursor"
      class="info-btn"
      aria-label="Vis informasjon"
    >?</button>

    <div v-if="open" class="modal-overlay" @click.self="open = false">
      <div
        class="modal-content"
        :style="{ top: position.y + 'px', left: position.x + 'px' }"
      >
        <p v-html="formattedText" class="modal-text"></p>
        <button @click="open = false" class="close-button">Lukk</button>
      </div>
    </div>
  </div>
</template>


<style scoped>
.info-btn {
  all: unset;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-orange);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  cursor: pointer;
  font-size: 20px;
  color: white;
  transition: background-color 0.3s ease;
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
  z-index: 100000; /* Ensure this is higher than other elements */
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 300px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  text-align: center;
  font-size: 15px;
}

.close-button {
  all: unset;
  margin-top: 15px;
  background-color: var(--color-blue);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.info-btn:hover {
  background: rgb(0, 161, 0);
}

</style>
