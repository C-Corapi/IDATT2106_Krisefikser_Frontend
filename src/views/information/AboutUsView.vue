<script setup lang="ts">
import InformationSection from '@/components/common/InformationSection.vue'

const sections = [
  {
    title: "Målet med Krisefikser",
    description: "Vårt mål er å gjøre det enkelt for alle å bli og holde seg forberedt til en krise, og dermed øke beredskapen i landet som helhet. Dette vil gjøre befolkingen tryggere, og minske belastning på myndighetene, så de kan bruke ressurser der de trengs mest.",
    listItems: ["Navn – for å identifisere deg som bruker",
      "Adresse – for leveranser eller tjenestetilpasning",
      "Lokasjon (GPS-koordinater eller IP-basert) – for funksjoner som kart, anbefalinger eller stedstjenester"]
  },
  {
    title: "Eiere",
    subtitle: "Idun Tokle Larsen & Sandra Hoem",
    description: "Spørsmål eller tilbakemelding? Kontakt oss på: trykrisefikser@gmail.com"
  },
  {
    title: "Driftsansvarlig",
    subtitle: "Team 8",
    description: "Charlotte Corapi, Edvard Berdal Eek, Elise Gjestad, Hans Lawrence Pettersen, Helene Kjerstad, Viktor Udnæs, Ylva Johanne Björnerstedt"
  }
  ]
</script>

<template>
  <main>
    <div class="page-wrapper">
      <h1>Om oss</h1>
      <InformationSection :sections="sections"/>
    </div>
  </main>
</template>

<style scoped>

</style>
