<script setup lang="ts">
import InformationPage from '@/components/information/InformationPage.vue'

const sections = [
  {
    title: "Varsling, informasjon og teknologi",
    description:
      "Når kriser oppstår, er det avgjørende å vite hva som skjer og hvordan du skal forholde deg. Nødvarsel på mobil varsler om akutt fare – forutsatt at du har 4G/5G-dekning. NRK P1 sender viktig info selv uten internett, og tyfoner (flyalarmen) gir varsellyder med ulik betydning: viktige meldinger (søk informasjon), flyalarm (søk dekning), og 'faren er over'. Ha en sveiv- eller batteridrevet radio og følg med på lokale myndigheters kanaler. Flere nyere biler har også eCall – et automatisk varslingssystem som kontakter nødsentralen ved ulykker. Du kan også trykke på SOS-knappen manuelt, men kun ved reelle nødsituasjoner. Feilbruk gir falske alarmer og sløser med ressurser. Sørg for at alle i bilen vet hvordan knappen fungerer."
},
{
  title: "Kildekritikk og desinformasjon",
    description:
  "I kriser kan feilinformasjon spre seg raskt. Vær nøye med å sjekke kildene – stol på informasjon fra myndigheter og redaktørstyrte medier. Vær ekstra på vakt ved sjokkerende eller følelsesladet innhold. Tenk over hva du deler. Tekst, bilde og video kan manipuleres. Sjekk hvem som står bak informasjonen, og unngå å spre videre uten å være sikker på innholdet."
},
{
  title: "Trygghet og samtaler med barn og unge",
    description:
  "Barn bør ikke overlates til sin egen fantasi i kriser. Svar ærlig og rolig på spørsmål, og skap trygghet. Vær åpen om at du ikke har alle svar. Skap et klima der barn kan uttrykke følelser. Lytt, vær tydelig og skap trygghet. Les mer hos Utdanningsdirektoratet for veiledning."
},
{
  title: "Sikkerhet, inneklima og alternativ oppvarming",
    description:
  "Ved bruk av alternative varmekilder som gass- eller parafinovner må man sørge for god ventilasjon og aldri bruke dem mens man sover. Luft jevnlig og bruk kun slikt utstyr under tilsyn. Dette forhindrer farlig luftkvalitet og brannfare. Isoler rom og sørg for tilgjengelige pledd og soveposer ved strømbrudd."
},
{
  title: "Mat, hygiene og vann",
    description:
  "Ha håndsprit, våtservietter og doposer klart. Ved vannmangel kan du bruke varmtvannsberederen eller samle regnvann. Spis ferskvarer først, deretter tørrmat. Lær deg enkle måltider uten strøm. Vask hendene der det er mulig for å unngå sykdommer."
},
{
  title: "Ekstremvær og forebygging av skader",
    description:
  "Sikre hagemøbler og presenninger før storm. Sjekk tak og rens sluk. Ved flom – flytt verdier opp og unngå kjelleren. Ved kulde og snøfall – ha varme klær, pledd og isoler rom. Ved lynnedslag – koble fra elektrisk utstyr og ha vern i sikringsskapet. Følg med på varsler fra varsom.no og andre offisielle kanaler."
}
]

const listTitle = "Sjekkliste under en krise"
const listSubtitle = "Ha kontroll på det viktigste"
const listItems = [
  "Bruk tepper, dyner og soveposer for å holde varmen.",
  "Bruk stearinlys, men følg brannsikkerhet.",
  "Ha en alternativ varmekilde som gassovn – bruk den trygt.",
  "Sørg for frisk luft hvis du bruker gass- eller parafinapparater.",
  "Lytt til NRK P1 eller nødvarsel på mobilen.",
  "Sjekk hva flyalarmen betyr og hvordan du skal reagere.",
  "Sikre løse gjenstander, tak og avløp ved storm og flom.",
  "Koble fra elektrisk utstyr ved tordenvær.",
  "Spis ferskvarer først, deretter tørrvarer og hermetikk.",
  "Ha drikkevann lagret og bruk varmtvannsberederen om nødvendig.",
  "Bruk engangsposer og bøtter som nødtoalett.",
  "Oppretthold hygiene og vask hendene regelmessig.",
  "Snakk med andre, hold kontakt og del trygg informasjon.",
  "Utfør pusteøvelser og oppretthold stabil døgnrytme.",
  "Vis ekstra omtanke for barn og gi dem trygghet.",
  "Bruk eCall kun ved reell nødsituasjon – aldri test av nysgjerrighet.",
  "Sørg for at alle i husstanden vet hvordan utstyr og varsling fungerer.",
  "Ha kontanter, drivstoff og batterier klart."
]

const infoCard = {
  title: 'Kart',
  description: 'Bruk kartet for oversikt over møtested, tilfuktsrom, hjertestartere, sykehus, og kriseberørte områder',
  link: '/kart'
}
</script>

<template>
  <main>
    <div class="page-wrapper">
      <h1>Under en krise</h1>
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
