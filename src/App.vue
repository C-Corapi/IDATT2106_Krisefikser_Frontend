<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/layout/Navigator.vue'
import PageFooter from './components/layout/PageFooter.vue'

</script>

<template>
    <Navigator />
    <RouterView />
    <PageFooter />
</template>

<style>
</style>
