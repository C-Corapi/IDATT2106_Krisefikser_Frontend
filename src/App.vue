<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/Navigator.vue'
import PageFooter from './components/PageFooter.vue'

</script>

<template>
    <Navigator />
    <RouterView />
    <PageFooter />
</template>

<style scoped>

</style>
