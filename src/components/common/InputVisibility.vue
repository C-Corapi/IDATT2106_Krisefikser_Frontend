<script setup lang="ts">

import { ref} from 'vue';
import IconEye from '@/components/icons/IconEye.vue';
import IconEyeSlash from '@/components/icons/IconEyeSlash.vue';


const emit = defineEmits(['update:type']);

const props = defineProps({
  type: {
    type: String,
    default: 'password',
    required: true,
  },
});


const isVisable = ref(false);
const inputType = ref(props.type);
const toggleVisability = () => {
  isVisable.value = !isVisable.value;
  // Emit an event to notify the parent component about the visibility change
  inputType.value = isVisable.value ? 'text' : 'password';
  emit('update:type', inputType.value);
};

</script>

<template>
  <div class="toggle-visability">
    <IconEye v-if="isVisable" @click="toggleVisability" />
    <IconEyeSlash v-else @click="toggleVisability" />
  </div>
</template>

<style scoped>
.toggle-visability {
  position: absolute;
  right: 12px;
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

.toggle-visability svg {
  width: 1.5rem; /* Ensure both icons have the same width */
  height: 1.5rem; /* Ensure both icons have the same height */
  display: block; /* Prevent inline spacing issues */
}

.toggle-visability:hover {
  color: #3490dc; /* Optional: Change color on hover */
}
</style>
