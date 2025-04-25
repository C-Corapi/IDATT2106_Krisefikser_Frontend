<script setup lang="ts">
import InformationCard from '@/components/InformationCard.vue'

</script>

<template>
  <main>
    <div class="intro">
      <h1>Husstand og beredskasgrupper</h1>
    </div>
    <div class="cards-wrapper">
      <InformationCard
        title="Opprett eller bli med i ny husstand"
        description="Oversikt over beredskapen til din husstand"
        link="/create-household"
      />
      <InformationCard
        title="Opprett eller bli med i ny beredskapsgruppe"
        description="Venter på godkjenning av forespørsel om å bli med i beredskapsgruppe"
        link="/create-group"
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
