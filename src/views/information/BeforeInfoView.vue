<script setup lang="ts">
import InformationPage from '@/components/information/InformationPage.vue'

const sections = [
  {
    title: "Hvorfor være forberedt?",
    subtitle: "Krisene kan komme plutselig – enten det er ekstremvær, strømbrudd eller digital svikt. Hvis du har tenkt gjennom ulike scenarier på forhånd, blir det enklere å ta riktige valg når noe skjer.",
    description:
      "Når samfunnet rammes av store hendelser, kan det ta tid før hjelpen kommer frem. Ved å være forberedt hjemme, bidrar du både til din egen trygghet og avlastning av nødetatene. Klimaendringer, krig og digitale trusler har gjort oss mer sårbare for strømstans, avbrudd i vannforsyning eller problemer med betaling og kommunikasjon. Hvis du har lagret vann og mat, har ekstra varme tilgjengelig og vet hvordan du får tak i informasjon uten internett eller strøm, er du bedre rustet til å klare deg gjennom krisen. Forberedelser er ikke kompliserte – de handler om å tenke gjennom hva du trenger i noen dager uten ekstern hjelp."
  },
  {
    title: "Hvordan være forberedt?",
    subtitle: "Gå gjennom hva du og husstanden trenger ved et lengre strømbrudd eller mangel på vann. Øv gjerne på hva dere skal gjøre, og sørg for at alle vet hvor dere finner viktig utstyr og informasjon.",
    description:
      "Start med å tenke på de mest grunnleggende behovene: vann, varme, lys, informasjon og kommunikasjon. Lag en oversikt over hva du har i huset, og hva som eventuelt mangler. Sørg for å rengjøre og fylle flasker eller kanner med kaldt vann. Oppbevar dem mørkt og kjølig, og bevar vannet i glass eller skift vannet minst en gang i året for å bevare god smak. Ha stearinlys, lommelykt og batteridrevet radio lett tilgjengelig. Det er også viktig å vite hvordan man isolerer rom for å holde varmen ved strømbrudd, for eksempel med pledd foran dører og vinduer. Øvelse gjør mester – snakk sammen om hvordan dere håndterer ulike krisesituasjoner."
  },
  {
    title: "Hvordan beredskapsgrupper og husstander kan hjelpe hverandre",
    subtitle: "Samarbeid med naboer eller en beredskapsgruppe gjør det lettere å dele kunnskap og ressurser. Sammen kan dere hjelpe hverandre med alt fra førstehjelp og informasjon til oppvarming, mat og transport.",
    description:
      "I en krise kan lokalt samarbeid være avgjørende. Deler du erfaringer og lager planer med naboer, borettslag eller en beredskapsgruppe, er dere bedre forberedt sammen. En slik gruppe kan fordele ansvar, som å skaffe ved, sikre tilgang til medisin og følge opp sårbare personer. Sammen kan dere koordinere bruk av stormkjøkken, vedovner eller aggregat, og sørge for at alle får viktig informasjon. Ved å snakke sammen på forhånd og avklare hvem som kan hjelpe med hva, blir det lettere å håndtere krevende situasjoner. Felles beredskap gir trygghet – både praktisk og sosialt – og gjør det lettere å komme gjennom en krise som husstand eller lokalsamfunn."
  }
]

const listTitle = "Beredskapslager"
const listSubtitle = "Et beredskapslager er ditt private sikkerhetsnett. I tillegg bør du ha en papirliste med telefonnumre og avtalt møtested for din husstand og/eller beredskapsgruppe, og avtalt overnatting hos noen dersom boligen blir kald. Alt dette gjør deg mindre sårbar dersom infrastrukturen svikter – og det gir deg trygghet i hverdagen."
const listItems = [
  "Rent drikkevann lagret på kanner eller flasker – minst 20 liter per person for en uke",
  "Langtidsholdbar mat som ikke trenger kjøling, for eksempel tørrvarer, hermetikk og energibarer",
  "Grill, kokeapparat eller stormkjøkken, med drivstoff egnet for innendørs bruk ved behov",
  "Varme klær, ullundertøy, pledd, dyner og soveposer for å holde varmen ved strømbrudd",
  "Stearinlys, fyrstikker, telys og lommelykter – gjerne med ekstra batterier eller solcellelading",
  "DAB-radio som går på batterier eller kan sveives, for å motta viktig informasjon uten strøm",
  "Førstehjelpsutstyr, inkludert nødvendige legemidler og personlige medisiner",
  "Jodtabletter til de under 40 år, gravide eller ammende",
  "Toalettpapir, våtservietter, håndsprit, bind, tamponger og andre nødvendige hygieneartikler",
  "Powerbank og ladekabler, gjerne ferdig ladet og oppbevart lett tilgjengelig",
  "Kontanter og flere betalingskort i tilfelle betalingsterminaler ikke fungerer",
  "Litt mat og vann til kjæledyr hvis du har det, samt nødvendige medisiner og utstyr",
  "Skrevet liste med viktige telefonnumre, som nødnummer, familie, naboer og fastlege",
  "Plan for overnatting hos venner eller familie hvis boligen blir for kald eller farlig",
  "Kopi av viktige dokumenter (pass, forsikringspapirer, medisinoversikt) lagret fysisk",
  "Ved eller annen alternativ oppvarming hvis du har mulighet, og vet hvordan det brukes trygt"
]

const infoCard = {
  title: 'Beredskapslager',
  description: 'Sjekk at lageret ditt har alt du trenger',
  link: '/beredskapslager'
}
</script>

<template>
  <main>
    <div class="page-wrapper">
      <h1>Før en krise</h1>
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
