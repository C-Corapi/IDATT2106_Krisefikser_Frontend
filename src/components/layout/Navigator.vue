<script setup lang="ts">
import { RouterLink } from 'vue-router'
import IconMap from '../icons/navigator/IconMap.vue'
import IconHouse from '../icons/navigator/IconHouse.vue'
import IconUser from '../icons/navigator/IconUser.vue'
import IconHouses from '../icons/navigator/IconHouses.vue'
import { computed, watch } from 'vue'
import { isAuthenticated } from '@/services/jwtService'


const home = 'Hjem'
const household = 'Husstand'
const groups = "Beredskapsgrupper"
const map = 'Kart'
const user = 'Profil'
const login = 'Logg inn'

watch(
  () => isAuthenticated.value,
  (newValue) => {
    if (newValue) {
      console.log('Token is valid in navigator!!')
    } else {
      console.log('Token is invalid')
    }
  },
  { deep: true }
)

</script>

<template>
  <header>
    <RouterLink to="/" id="logo-link">
      <img src="../../assets/logo.svg" alt="Logo" class="logo" />
      <p class="nav-link" id="home">{{ home }}</p>
    </RouterLink>
    <nav class="nav">
      <RouterLink to="/groups-overview" class="nav-link"> <IconHouses/> {{ groups }}</RouterLink>

      <RouterLink to="/household" class="nav-link"> <IconHouse/> {{ household }}</RouterLink>

      <RouterLink to="/map" class="nav-link"> <IconMap/> {{ map }}</RouterLink>

      <RouterLink v-if="isAuthenticated" to="/profile" class="nav-link"> <IconUser/> {{ user }}</RouterLink>

      <RouterLink v-else to="/login" class="nav-link"> <IconUser/> {{ login }}  </RouterLink>
    </nav>
  </header>
</template>


<style scoped>

#logo-link {
  display: flex;
  align-items: center;
  height: 100%;
  background-color: var(--color-heading);
  padding: 0;
  text-decoration: none;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  border-left: 1px solid rgba(0, 0, 0, 0.1);
}

.logo {
  display: flex;
  height: 100%;
  object-fit: contain; /* Ensure the logo scales proportionally without distortion */
  align-items: center;
  background-color: var(--color-accent-1);
  border: var(--color-accent-1) 2px solid;
}


header {
  width: 100%;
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
  z-index: 1001;
  box-sizing: border-box;
  background-color: var(--color-heading);
}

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
  text-decoration: none;
  padding: 20px 20px;
  transition: all 0.2s ease;
  gap: 0.5rem;
  font-size: 16px;
  position: relative;
  color: var(--color-header-text);
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background-color: gray;
  transition: width 0.2s ease;
  pointer-events: none;
}


.nav-link:hover:after {
  width: 90%;
}

.nav-link.router-link-active {
  font-weight: 500;
}

.nav-link.router-link-active:after {
  width: 70%;
}

#home{
  transition: none;
}

#home:hover:after {
  width: 0;
}



</style>
