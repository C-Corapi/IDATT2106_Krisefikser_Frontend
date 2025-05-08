<script setup lang="ts">

import { ref} from 'vue';
import IconEye from '@/components/icons/IconEye.vue';
import IconEyeSlash from '@/components/icons/IconEyeSlash.vue';


const emit = defineEmits(['update:type']);


const isVisible = ref(false);
const toggleVisibility = () => {
  isVisible.value = !isVisible.value;
  // Emit an event to notify the parent component about the visibility change
  emit('update:type', isVisible.value ? 'text' : 'password');
};

</script>

<template>
  <div id="visibility-toggle" class="visibility-toggle" @click="toggleVisibility">
    <IconEye v-if="isVisible"/>
    <IconEyeSlash v-else/>
  </div>
</template>

<style scoped>
.visibility-toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%); /* Vertically center the icon */
  cursor: pointer;
  color: #606f7b; /* Optional: Adjust icon color */
  z-index: 2;
  width: 1.5rem; /* Set a fixed width */
  height: 1.5rem; /* Set a fixed height */
  display: flex;
  justify-content: center;
  align-items: center;
}

.visibility-toggle svg {
  width: 1.5rem; /* Ensure both icons have the same width */
  height: 1.5rem; /* Ensure both icons have the same height */
  display: block; /* Prevent inline spacing issues */
}

.visibility-toggle:hover {
  color: #3490dc; /* Optional: Change color on hover */
}
</style>
