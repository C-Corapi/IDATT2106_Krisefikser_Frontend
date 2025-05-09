<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'
</script>

<template>
  <main>
    <div class="intro">
      <h1>
        <img src="/favicon.svg" alt="Krisefikser Logo" class="logo" />
        Krisefikser
      </h1>
      <h2>
        Lær mer om hvordan du kan forberede deg på kriser og håndtere dem når de skjer.
        <br />
        Med Krisefikser kan du også holde oversikt over din husstands beredskap,
        meld husstanden din inn i beredskapsgrupper.
        <br />
      </h2>
    </div>
    <div class="grid-container">
      <InformationCard
        title="Før en krisesituasjon"
        description="Er du forberedt på en krise?"
        link="/before"
        :read-more="true"
      />
      <InformationCard
        title="Under en krisesituasjon"
        description="Hvordan håndtere en krisesituasjon?"
        link="/during"
        :read-more="true"
      />
      <InformationCard
        title="Etter en krisesituasjon"
        description="Hva kan du gjøre etter en krise?"
        link="/after"
        :read-more="true"
      />
    </div>
  </main>
</template>

<style scoped>
h1 {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem; /* Add spacing between the logo and the text */
}

h1 .logo {
  width: 40px; /* Adjust the size of the logo */
  height: auto; /* Maintain aspect ratio */
}
</style>
