import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BeredLagerView from '../views/BeredLagerView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/beredskapslager',
      name: 'beredskapslager',
      component: BeredLagerView,
    },

    {
      path: '/login',
      name: 'login',

      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',

      component: () => import('../views/RegisterView.vue'),
    },
    {
      path: '/before',
      name: 'before',

      component: () => import('../views/BeforeInfoView.vue'),
    },
    {
      path: '/during',
      name: 'during',

      component: () => import('../views/DuringInfoView.vue'),
    },
    {
      path: '/after',
      name: 'after',

      component: () => import('../views/AfterInfoView.vue'),
    },
  ],
})

export default router
