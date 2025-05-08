import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import PageFooter from '@/components/layout/PageFooter.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/about-us', name: 'AboutUs', component: { template: '<div>About Us</div>' } },
    { path: '/privacy', name: 'Privacy', component: { template: '<div>Privacy</div>' } },
  ],
})

describe('PageFooter.vue', () => {
  it('renders emergency contact numbers', async () => {
    const wrapper = mount(PageFooter)

    expect(wrapper.text()).toContain('Politi: 112')
    expect(wrapper.text()).toContain('Brann: 110')
    expect(wrapper.text()).toContain('Ambulanse: 113')
  })

  it('contains links to about and privacy pages', async () => {
    const wrapper = mount(PageFooter, {
      global: {
        plugins: [router],
      },
    })

    const links = wrapper.findAllComponents({ name: 'RouterLink' })
    expect(links.length).toBe(2)

    const aboutLink = links.find(link => link.props().to === '/about-us')
    const privacyLink = links.find(link => link.props().to === '/privacy')

    expect(aboutLink).toBeTruthy()
    expect(privacyLink).toBeTruthy()
  })
})
