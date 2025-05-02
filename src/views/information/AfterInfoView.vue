<script setup lang="ts">
import InformationPage from '@/components/information/InformationPage.vue'

const sections = [
  {
    title: "Helse og støtte etter krisen",
    description:
      "Etter en krise har du rett til psykososial oppfølging. Kommunen skal ta kontakt og gi hjelp tilpasset din situasjon. Det kan være snakk om samtaler med fastlege, helsestasjon eller kommunens kriseteam. Ved behov kan du også ha krav på hjelp fra spesialisthelsetjenesten. Hvis du opplever psykiske plager, er det viktig å søke hjelp tidlig. Mange kommuner tilbyr 'rask psykisk helsehjelp' og egne telefonlinjer for krisehjelp. Du kan også kontakte Mental Helse på 116 123 eller snakke med fastlegen din for henvisning. Husk at fysisk aktivitet, faste rutiner og sosial støtte bidrar til bedre psykisk helse."
  },
  {
    title: "Forsikring og økonomisk støtte",
    description:
      "Ta kontakt med forsikringsselskapet ditt så snart som mulig. Meld skader, ta bilder og lag en oversikt over ødelagte eiendeler og kvitteringer. Husk at innbo og bygning kan være forsikret gjennom ulike avtaler og selskaper. I alvorlige tilfeller kan NAV hjelpe med økonomisk støtte, bostøtte eller midlertidig bolig. Du kan også ha rett til økonomisk sosialhjelp i en overgangsperiode."
  },
  {
    title: "Sikre og rengjøre eiendommen",
    description:
      "Hvis politiet ikke har sperret området, er du selv ansvarlig for å sikre boligen. Lås dører og vinduer, dekk til ødelagte flater og ta med verdisaker hvis det er trygt. Brannvesenet kan hjelpe med å pumpe ut vann, men det er ofte lang ventetid. Private aktører tilbyr også rensing av eiendeler, samt lukt- og fuktsanering. Det er viktig å dokumentere alle skader før rengjøring eller fjerning av eiendeler."
  },
  {
    title: "Bolig etter evakuering",
    description:
      "Dersom boligen din er ubeboelig, kan du forsøke å overnatte hos familie eller venner. Kommunen tilbyr ofte midlertidige løsninger ved store hendelser. Hvis du er i en akutt situasjon uten et sted å bo, har NAV plikt til å hjelpe. Les mer hos NAV"
  }
]

const listTitle = "Viktigst å huske på"
const listSubtitle = "Disse punktene kan hjelpe deg i etterkant av en krise"
const listItems = [
  "Bruk tid på det du kan gjøre noe med, og tillat deg å ta pauser",
  "Oppretthold rutiner og god hygiene for å skape forutsigbarhet",
  "Snakk med andre og søk sosial kontakt for støtte",
  "Søk hjelp tidlig dersom du har psykiske eller fysiske plager",
  "Ta kontakt med forsikringen din og dokumentér skader tidlig",
  "Sørg for trygg midlertidig bolig hvis hjemmet ditt er skadet",
  "Ikke opphold deg i hus som er sperret av politi eller ustabile",
  "Bruk humor og fysisk aktivitet som hjelp i hverdagen",
  "Del kun informasjon fra troverdige kilder for å unngå desinformasjon"
]

const infoCard = {
  title: 'Husstand',
  description: 'Sjekk hvordan det går husstanden og beredskapslageret ditt',
  link: '/husstand'
}

</script>

<template>
  <main>
    <div class="page-wrapper">
      <h1>Etter en krise</h1>
      <InformationPage :sections="sections"
                       :listTitle="listTitle" :listSubtitle="listSubtitle" :listItems="listItems"
                       :infoCard="infoCard"/>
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
