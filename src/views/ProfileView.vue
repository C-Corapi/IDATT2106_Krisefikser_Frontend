<script setup lang="ts">
import { logout } from '@/api/authentication.ts'
import InformationCard from '@/components/InformationCard.vue'

</script>

<template>
  <main>
    <div class="intro">
      <h1>Din profil</h1>
      <h3>Lær om beredskap</h3>
    </div>
    <div class="cards-wrapper">
      <InformationCard
        title="Din beredskap"
        description="Få en oversikt over din husstands og dine gruppers beredskap"
        link="/preparedness"
      />
      <InformationCard
        title="Husstand og beredskapsgrupper"
        description="Opprett eller bli med i husstand eller beredskapsgruppe"
        link="/household-groups"
      />
      <InformationCard
        title="Rediger din profil"
        description="Endre navn, e-post eller passord for din profil"
        link="/edit-profile"
      />
      <InformationCard
        @click.native="logout()"
        title="Logg ut"
        description="Logg ut av denne brukeren. Du vil bli sendt til hjem-siden"
        link="/"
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
