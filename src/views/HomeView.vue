<script setup lang="ts">
import InformationCard from '@/components/InformationCard.vue'
</script>

<template>
  <main>
    <div class="intro">
      <h1>Hjem</h1>
      <h3>Lær om beredskap</h3>
    </div>
    <div class="cards-wrapper">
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
  </main>
</template>

<style scoped>
.intro {
  text-align: center;
  margin-top: 2rem;
}

.intro h3 {
  font-size: 1.3rem;
  color: var(--color-blue);
}

.cards-wrapper {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  margin-top: 4rem;
}
</style>
