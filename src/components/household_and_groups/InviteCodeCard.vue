<script setup lang="ts">
import { ref, onMounted } from 'vue';

defineProps({
  inviteCode: {
    type: String,
    required: true,
  },
});

</script>

<template>
  <div class="invite-container">
      <h2 class="invite-title">Invitasjonskode</h2>
      <h2 class="invite-code" tabindex="0">{{ inviteCode }}</h2>
  </div>
</template>

<style scoped>
/** SE OGSÅ MAIN.CSS */

.invite-container {
  background-color: var(--color-heading);
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-header-text);
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 1rem;
  padding: 1rem;
  justify-content: center;
}

.invite-title {
  font-size: 2rem;
  color: var(--color-header-text);
  margin-bottom: 1rem;
}

.invite-code {
  border: 4px solid var(--color-orange);
  border-radius: 1rem;
  background-color: var(--color-heading);
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-header-text);
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .invite-title {
    font-size: clamp(1.5rem, 2vw, 2rem);
  }
}
</style>
