<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigator from './components/layout/Navigator.vue'
import PageFooter from './components/layout/PageFooter.vue'
import { onMounted } from 'vue';
import { createWsClient } from './api/client/wsClient';
import { isAuthenticated } from './services/jwtService';
import { setUserDecisionForLocationSharing } from './api/geolocation';
import userService from './services/userService';
import locationService from './services/locationService';

onMounted(() => {
  createWsClient().then(() => {
    if (isAuthenticated.value && userService.isUserInhousehold()) {
      setUserDecisionForLocationSharing()
      userService.fetchCurrentUser()
    }
  })

  locationService.updateCurrentLocation();

});
</script>

<template>
    <Navigator />
    <RouterView />
    <PageFooter />
</template>

<style>
</style>
