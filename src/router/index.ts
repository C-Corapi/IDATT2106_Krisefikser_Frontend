import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/information/HomeView.vue'
import { isAuthenticated } from '@/services/jwtService';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/storage',
      name: 'storage',
      component: () => import('../views/storage/HouseholdStorageView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'login',

      component: () => import('../views/user/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',

      component: () => import('../views/user/RegisterView.vue'),
    },

    {
      path: '/auth/reset-password',
      name: 'reset-password',

      component: () => import('../views/user/ResetPasswordView.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/user/ProfileView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/create-household',
      name: 'create-household',
      component: () => import('@/views/household/CreateHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/house-invite-code',
      name: 'house-invite-code',
      component: () => import('@/views/household/HouseholdInviteCodeView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/edit-household',
      name: 'edit-household',
      component: () => import('@/views/household/EditHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/create-group',
      name: 'create-group',
      component: () => import('@/views/group/CreateGroupView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/group/:groupId',
      name: 'group',
      component: () => import('@/views/group/GroupView.vue'),
      props: true,
      meta: { requiresAuth: true },
    },
    {
      path: '/group/:groupId/storage',
      name: 'group-storage',
      component: () => import('@/views/storage/GroupStorageView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/group-invite-code',
      name: 'group-invite-code',
      component: () => import('@/views/group/JoinEmergencyGroupView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/house-groups',
      name: 'house-groups',
      component: () => import('@/views/group/HouseGroupsView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/groups-overview',
      name: 'groups-overview',
      component: () => import('@/views/group/AllGroupsView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/before',
      name: 'before',

      component: () => import('@/views/information/BeforeInfoView.vue'),
    },
    {
      path: '/during',
      name: 'during',

      component: () => import('@/views/information/DuringInfoView.vue'),
    },
    {
      path: '/after',
      name: 'after',

      component: () => import('@/views/information/AfterInfoView.vue'),
    },
    {
      path: '/map',
      name: 'map',

      component: () => import('@/views/map/MapView.vue'),
    },
    {
      path: '/preparedness',
      name: 'preparedness',
      component: () => import('@/views/storage/PrepView.vue'),
    },
    {
      path: '/privacy',
      name: 'privacy',

      component: () => import('@/views/information/PrivacyAgreementView.vue')
    },
    {
      path: '/household',
      name: 'household',

      component: () => import('@/views/household/MyHouseholdView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/edit-profile',
      name: 'edit-profile',

      component: () => import('@/views/user/EditProfileView.vue')
    },
    {
      path: '/about-us',
      name: 'about-us',

      component: () => import('@/views/information/AboutUsView.vue')
    },
  ],
})

router.beforeEach((to, from, next) => {
  console.log('Navigating to:', to.fullPath);
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated.value) {
    console.log('User is not authenticated, redirecting to login');
    next({ name: 'login' })
  } else {
    next()
  }
})


export default router
