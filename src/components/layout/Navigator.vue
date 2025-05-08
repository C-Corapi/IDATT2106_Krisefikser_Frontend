<script setup lang="ts">
import { RouterLink } from 'vue-router'
import IconMap from '../icons/navigator/IconMap.vue'
import IconHouse from '../icons/navigator/IconHouse.vue'
import IconUser from '../icons/navigator/IconUser.vue'
import IconHouses from '../icons/navigator/IconHouses.vue'
import { ref, watch, computed} from 'vue'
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

const showMenu = ref(false)
function toggleMenu() {
  showMenu.value = !showMenu.value
}

</script>

<template>
  <header>
    <RouterLink to="/" id="logo-link">
      <img src="../../assets/logo.svg" alt="Logo" class="logo" />
      <a class="nav-link" id="home">{{ home }}</a>
    </RouterLink>

    <button
      class="hamburger"
      @click="toggleMenu"
      :aria-expanded="showMenu"
      aria-label="Toggle navigation"
    >
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>

    <nav class="nav" :class="{open:showMenu}">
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
  height: auto;
  background-color: var(--color-heading);
  padding: 0;
  text-decoration: none;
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
  min-height: 3.125rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0;
  margin-top: 0;
  border-bottom: 0.0625rem solid rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1001;
  box-sizing: border-box;
  background-color: var(--color-heading);
}

.hamburger {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 2rem;
  height: 1.25rem;
  background: none;
  border: none;
  cursor: pointer;
}
.hamburger .bar {
  display: block;
  height: 0.125rem;
  width: 100%;
  background-color: var(--color-header-text);
}

.nav {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  margin-left: auto;
  height: 100%;
  min-height: 100%;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.nav-link {
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  text-decoration: none;
  padding: 1rem;
  transition: all 0.2s ease;
  gap: 0.5rem;
  font-size: 1rem;
  position: relative;
  color: var(--color-header-text);
  min-width: 0;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0.125rem;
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

@media (max-width: 768px) {
  /* show hamburger */
  .hamburger {
    display: flex;
  }
  /* hide nav off-canvas by default */
  .nav {
    position: absolute;
    top: 100%;      /* just below header */
    right: 0;
    background: var(--color-heading);
    flex-direction: column;
    width: 12.5rem;
    height: auto;
    min-height: 0;
    display: none;
    box-shadow: 0 0.125rem 0.5rem rgba(0,0,0,0.2);

  }

  /* when toggled, slide it in */
  .nav.open {
    display: flex;
  }
  /* full-width links for easier tapping */
  .nav-link {
    padding: 1rem;
  }
}


</style>
