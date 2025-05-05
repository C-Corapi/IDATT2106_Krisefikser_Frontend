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
        <p>
          <router-link to="/about-us">Om oss</router-link>
        </p>
        <p>
          <router-link to="/privacy">Personvernerklæring</router-link>
        </p>
      </div>
    </div>
  </footer>
</template>


<style scoped>
.footer {
  color: var(--color-text);
  border-top: 1px solid var(--color-border);

  width: 100%;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  margin-top: auto; /* Push the footer to the bottom */
}

.footer-title {
  font-weight: 800;
  font-size: 1rem;
  color: var(--color-heading);
}

.footer-info {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: center;
  gap: 5rem;
  font-size: 0.9rem;
  color: var(--color-text);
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

