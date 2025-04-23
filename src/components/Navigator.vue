<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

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
  <nav class="home-container">
        <RouterLink to="/" class="nav-link">
          {{ home }}
        </RouterLink>
      </nav>
      <nav class="nav">
          <RouterLink to="/info" class="nav-link"> <IconInfo/> {{ info }}</RouterLink>

          <RouterLink to="/map" class="nav-link"> <IconMap/> {{ map }}</RouterLink>

          <RouterLink v-if="isSignedIn()" to="/user" class="nav-link"> <IconUser/> {{ user }}</RouterLink>

          <RouterLink v-else to="/login" class="nav-link"> <IconUser/> {{ login }}  </RouterLink>
      </nav>
</template>


<style scoped>

.nav {
  display: flex;
  flex-direction: row;
  align-items:center;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  min-height: 100%;
}

.nav-link {
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  color: #687F7F;
  text-decoration: none;
  padding: 20px 20px;
  gap: 10px;
  transition: all 0.2s ease;
  font-size: 16px;
  position: relative;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background-color: #5DC1BD;
  transition: width 0.2s ease;
  pointer-events: none;
}

.nav-link:hover {
  color: #5DC1BD;
}

.nav-link:hover:after {
  width: 70%;
}

.nav-link.router-link-active {
  color: #5DC1BD;
  font-weight: 500;
}

.nav-link.router-link-active:after {
  width: 70%;
}


</style>
