<script setup lang="ts">
import InformationPage from '@/components/InformationPage.vue'
</script>

<template>
  <main>
    <h1>Før en krise</h1>
    <div class="page-wrapper">
      <InformationPage
        description="Er du forberedt på en krise?"
      />
    </div>
  </main>
</template>

<style scoped>
.page-wrapper {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  margin-top: 4rem;
}
</style>
