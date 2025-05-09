<script setup lang="ts">
import InformationCard from '@/components/common/InformationCard.vue'
import authService from '@/services/authService';


async function handleLogout(){
  await authService.authLogout();
}

</script>

<template>
  <main>
    <div class="intro">
      <h1>Din profil</h1>
    </div>
    <div class="grid-container">
      <InformationCard
        title="Rediger din profil"
        description="Endre navn, e-post eller passord for din profil"
        link="/edit-profile"
      />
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
      <InformationCard
        @click="handleLogout()"
        title="Logg ut"
        description="Logg ut av denne brukeren. Du vil bli sendt til hjem-siden"
        link="/login"
        :danger=true
      />
    </div>
  </main>
</template>
