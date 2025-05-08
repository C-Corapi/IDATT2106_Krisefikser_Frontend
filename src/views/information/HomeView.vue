<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'
</script>

<template>
  <main>
    <div class="intro">
      <h1>Hjem</h1>
      <h2>Lær om beredskap</h2>
    </div>
    <div class="grid-container">
      <InformationCard
        title="Før en krisesituasjon"
        description="Er du forberedt på en krise?"
        link="/before"
      />
      <InformationCard
        title="Under en krisesituasjon"
        description="Hvordan håndtere en krisesituasjon?"
        link="/during"
      />
      <InformationCard
        title="Etter en krisesituasjon"
        description="Hva kan du gjøre etter en krise?"
        link="/after"
      />
    </div>
  </main>
</template>

<style scoped>

main {
  display: flex;
  flex-direction: column;
  padding: 2rem;
}

</style>
