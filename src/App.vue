<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/Navigator.vue'

</script>

<template>
  <main>
    <Navigator />
    <RouterView />
  </main>
</template>

<style>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  min-height: 100vh;
}
</style>
