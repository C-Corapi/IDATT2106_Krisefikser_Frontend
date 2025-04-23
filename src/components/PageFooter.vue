<script setup lang="ts">

</script>

<template>
  <footer class="footer">
    <div class="footer-title">Verktøy og Kontaktinformasjon</div>
    <div class="footer-info">
      <div class="footer-numbers">
        <p>Politi: 112</p>
        <p>Brann: 110</p>
        <p>Ambulanse: 113</p>
      </div>
      <div class="footer-links">
        <p>Om oss</p>
        <p>Kontakt oss</p>
        <p>Personvernerklæring</p>
      </div>
    </div>
  </footer>
</template>


<style scoped>
.footer {
  width: 100%;
  padding: 2rem 1rem;
  background-color: white;
  border-top: 1px solid gray;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  font-family: 'Inter', sans-serif;
}

.footer-title {
  font-weight: 800;
  font-size: 1rem;
}

.footer-info {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: center;
  gap: 5rem;
  color: black;
  font-size: 0.95rem;
}

.footer-numbers {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.footer-links {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>

