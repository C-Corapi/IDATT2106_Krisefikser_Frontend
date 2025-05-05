<script setup lang="ts">
import { logout } from '@/api/authentication.ts'
import InformationCard from '@/components/layout/InformationCard.vue'


</script>

<template>
    <div class="intro">
      <h1>Din profil</h1>
    </div>
    <div class="grid-container">
      <InformationCard
        title="Din beredskap"
        description="Få en oversikt over din husstands og dine gruppers beredskap"
        link="/preparedness"
      />
      <InformationCard
        title="Husstand og grupper"
        description="Opprett eller bli med i husstand eller beredskapsgruppe"
        link="/house-groups"
      />
      <InformationCard
        title="Rediger din profil"
        description="Endre navn, e-post eller passord for din profil"
        link="/edit-profile"
      />
      <InformationCard
        @click="logout()"
        title="Logg ut"
        description="Logg ut av denne brukeren. Du vil bli sendt til hjem-siden"
        link="/login"
        :danger=true
      />
    </div>
</template>
