<script setup lang="ts">
import PrivacyAgreementView from '@/views/information/PrivacyAgreementView.vue'

const sections = [
  {
    title: "1. Hvilke opplysninger vi samler inn",
    subtitle: "Når du bruker våre tjenester, kan vi samle inn følgende personopplysninger:",
    listItems: ["Navn – for å identifisere deg som bruker",
      "Adresse – for leveranser eller tjenestetilpasning",
      "Lokasjon (GPS-koordinater eller IP-basert) – for funksjoner som kart, anbefalinger eller stedstjenester"]
  },
  {
    title: "2. Hvordan vi bruker opplysningene",
    subtitle: "Opplysningene brukes til følgende formål:",
    listItems: ["For å levere og forbedre våre tjenester",
      "For å tilpasse innhold basert på din lokasjon",
      "For å sende deg relevant informasjon og varsler",
      "For å etterleve rettslige forpliktelser"]
  },
  {
    title: "3. Lagring og sikkerhet",
    subtitle: "Dine personopplysninger lagres sikkert og behandles i tråd med gjeldende personvernlovgivning (herunder EUs personvernforordning, GDPR). Tilgangen til opplysningene er begrenset til autoriserte personer.",
  },
  {
    title: "4. Dine rettigheter",
    subtitle: "Du har rett til:",
    listItems: ["Å be om innsyn i hvilke opplysninger vi har lagret om deg",
      "Å be om retting eller sletting av opplysninger",
      "Å protestere mot eller begrense behandlingen",
      "Å trekke tilbake samtykke"],
    description: "For å utøve dine rettigheter, kontakt oss på [din kontakt-e-post]."
  },
  {
    title: "5. Tredjepartsdeling",
    subtitle: "Vi deler ikke dine personopplysninger med tredjeparter uten ditt samtykke, med mindre det er nødvendig for å levere tjenesten (for eksempel karttjenester) eller vi er pålagt det ved lov."
  },
]

</script>

<template>
  <main>
    <div class="page-wrapper">
      <h1>Personvern</h1>
      <h2>Sist oppdatert: 22. april 2025</h2>
      <PrivacyAgreementView :sections="sections"/>
    </div>
  </main>
</template>

<style scoped>
.page-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1.2rem;
  margin-top: 4rem;
}
</style>
