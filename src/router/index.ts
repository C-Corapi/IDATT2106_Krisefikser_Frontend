import { createRouter, createWebHistory } from 'vue-router'
import { isTokenValid } from '@/api/authentication'
import HomeView from '../views/HomeView.vue'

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
      path: '/storage',
      name: 'storage',
      component: () => import('../views/StorageView.vue'),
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
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfileView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/create-household',
      name: 'create-household',
      component: () => import('../views/CreateHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/house-invite-code',
      name: 'house-invite-code',
      component: () => import('../views/HouseholdInviteCodeView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/edit-household',
      name: 'edit-household',
      component: () => import('../views/EditHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/create-group',
      name: 'create-group',
      component: () => import('../views/CreateGroupView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/house-groups',
      name: 'house-groups',
      component: () => import('../views/HouseGroupsView.vue'),
      meta: { requiresAuth: true },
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
    {
      path: '/map',
      name: 'map',

      component: () => import('@/views/MapView.vue'),
    },
    {
      path: '/preparedness',
      name: 'preparedness',
      component: () => import('@/views/PrepView.vue'),
    },
    {
      path: '/privacy',
      name: 'privacy',

      component: () => import('@/views/PrivacyAgreementView.vue')
    },
    {
      path: '/household',
      name: 'household',

      component: () => import('@/views/MyHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/edit-profile',
      name: 'edit-profile',

      component: () => import('@/views/EditProfileView.vue')
    },
  ],
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = isTokenValid();
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next({ name: 'login' })
  } else {
    next()
  }
})


export default router
