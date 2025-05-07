
<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'
import PrepStatus from '@/components/storage/PrepStatus.vue'
</script>

<template>
  <main>
    <div class="intro">
      <h1>Mitt Beredskap</h1>
    </div>
    <div class="cards-wrapper">
      <InformationCard
        title="Husstand"
        description="Er du forberedt på en krise?"
        link="/storage"
        :component=PrepStatus
      />
      <InformationCard
        title="Beredskapsgruppe"
        description="Hvordan håndtere en krisesituasjon?"
        link="/during"
        :component=PrepStatus
      />
    </div>
  </main>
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
