<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/Navigator.vue'
import PageFooter from './components/PageFooter.vue'

</script>

<template>
  <main>
    <Navigator />
    <RouterView />
    <PageFooter />
  </main>
</template>

<style>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  min-height: 100vh;
  padding: 1rem;
  align-items: center;
}
</style>
