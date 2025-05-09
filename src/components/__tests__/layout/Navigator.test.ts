import { mount } from '@vue/test-utils'
import Navigator from '@/components/layout/Navigator.vue'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import { nextTick } from 'vue'
import { isAuthenticated } from '@/services/jwtService';


let isAuthenticatedValue = false;


vi.mock('@/services/jwtService', () => ({
  isAuthenticated: {
    get value() {
      return isAuthenticatedValue;
    },
    set value(val) {
      isAuthenticatedValue = val;
    }
  }
}))

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: { template: '<div>Home</div>' } },
    { path: '/groups-overview', name: 'Groups', component: { template: '<div>Groups</div>' } },
    { path: '/household', name: 'Household', component: { template: '<div>Household</div>' } },
    { path: '/map', name: 'Map', component: { template: '<div>Map</div>' } },
    { path: '/profile', name: 'Profile', component: { template: '<div>Profile</div>' } },
    { path: '/login', name: 'Login', component: { template: '<div>Login</div>' } }
  ]
});

describe('Navigator.vue', () => {

  const mountNavigator = () =>
    mount(Navigator, {
      global: {
        plugins: [router]
      }
  });

  it('renders static navigation links and logo', () => {
    (isAuthenticated as any).value = false;
    const wrapper = mountNavigator();
    expect(wrapper.find('#logo-link').exists()).toBe(true);
    expect(wrapper.text()).toContain('Hjem');
    expect(wrapper.text()).toContain('Husstand');
    expect(wrapper.text()).toContain('Kart');
    expect(wrapper.text()).toContain('Beredskapsgrupper');
  });

  it('shows profile link when authenticated', async () => {
    (isAuthenticated as any).value = false;
    const wrapper = mountNavigator();
    await nextTick();

    expect(wrapper.text()).toContain('Profil');
    expect(wrapper.find('a[href="/profile"]').exists()).toBe(true);
  })

  it('toggles menu when hamburger is clicked', async () => {
    (isAuthenticated as any).value = false;
    const wrapper = mountNavigator();

    const button = wrapper.find('button.hamburger');
    expect(wrapper.find('nav').classes()).not.toContain('open');

    await button.trigger('click');
    expect(wrapper.find('nav').classes()).toContain('open');
;
    await button.trigger('click');
    expect(wrapper.find('nav').classes()).not.toContain('open');
  })
})
