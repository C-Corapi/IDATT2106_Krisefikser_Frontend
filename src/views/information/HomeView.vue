<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'
</script>

<template>
    <div class="intro">
      <h1>Hjem</h1>
      <h3>Lær om beredskap</h3>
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
    <div class="cards-wrapper">
      <InformationCard
        title="Ta en beredskapsquiz"
        description="Test kunnskapen din!"
        link="/quiz"
      />
    </div>
</template>

<style scoped>


.cards-wrapper {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  margin-top: 4rem;
}
</style>
