<script setup lang="ts">
import PrivacyAgreement from '@/components/PrivacyAgreement.vue'
import { onMounted } from 'vue'

const emit = defineEmits(['close']);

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

onMounted(() => {
  const modal = document.querySelector('.modal-content');
  if (modal) modal.scrollTop = 0;
});
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="modal-content">
      <div class="page-wrapper">
        <h1>Personvern</h1>
        <h2>Sist oppdatert: 22. april 2025</h2>
        <PrivacyAgreement :sections="sections"/>
      </div>
      <button class="button" @click="emit('close')">Lukk</button> <!--switch button to CircleX after 13-emergency-storage is merged with main -->
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  z-index: 9999;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 100vh;
  overflow-y: auto;
}
.modal-content {
  position: relative;
  z-index: 10000;
  background: var(--vt-c-white);
  padding: 2rem;
  border-radius: 1rem;
  width: 800px;
  max-width: 90%;
  max-height: 90vh;
  text-align: center;
  color: var(--color-text);
  overflow-y: auto;
}
</style>
