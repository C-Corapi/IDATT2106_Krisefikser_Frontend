<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/layout/Navigator.vue'
import PageFooter from './components/layout/PageFooter.vue'
import { onMounted } from 'vue';
import { createWsClient } from './api/client/wsClient';
import { isAuthenticated } from './services/jwtService';
import userService from './services/userService';
import locationService from '@/services/locationService.ts'

onMounted(() => {
  createWsClient().then(() => {
    if (isAuthenticated.value && userService.isUserInhousehold()) {
      locationService.setUserDecisionForLocationSharing()
      userService.fetchCurrentUser()
    }
  })
});
</script>

<template>
    <Navigator />
    <RouterView />
    <PageFooter />
</template>

<style>
</style>
