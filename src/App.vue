<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import Navigator from './components/Navigator.vue'

const home = 'Home'
const info = 'Information'
const map = 'Map'
const user = 'User'
const login = 'Login'

const isSignedIn = () => {
  // Replace with your actual authentication logic
  return false; // Simulating a user not being signed in
}

</script>

<template>
  <div class="app-container">
    <header>
      <Navigator />
    </header>
    <RouterView />
  </div>
</template>

<style scoped>
.logo{
  height: 100%;
  object-fit: contain; /* Ensure the logo scales proportionally without distortion */
}

.home-container {
  display: flex;
  flex-direction: row;
  align-items: stretch; /* Stretch children (logo) to fill the container's height */
  justify-content: center;
  height: 100%;
}
header {
  width: 100%;
  background-color: #E1F1F1;
  min-height: 50px;
  height: 70px;
  max-height: 70px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding: 0;
  margin-top: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-sizing: border-box;
}
.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box; /* Include padding in width calculations */
  overflow-x: hidden; /* Prevent horizontal scrolling */
  overflow-y: hidden; /* Prevent vertical scrolling */
  padding-top: 60px; /* Add padding to the top */
}
</style>
