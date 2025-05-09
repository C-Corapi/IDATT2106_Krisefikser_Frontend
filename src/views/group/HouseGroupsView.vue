<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'

</script>

<template>
  <main>
    <div class="intro">
      <h1>Husstand og beredskasgrupper</h1>
    </div>
    <div class="grid-container">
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
.grid-container {
  /* as many 20rem-wide cards as will fit, but never stretch them past their min */

  /* limit overall width and center on large screens */
  margin: 0 auto;
}
</style>
