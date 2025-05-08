import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import AdminHeader from '@/components/map/MapAdminHeader.vue';
import { Shield, Plus } from 'lucide-vue-next';

describe('AdminHeader.vue', () => {
  it('renders header with logo and navigation buttons', () => {
    const wrapper = mount(AdminHeader);

    // Check logo and title
    expect(wrapper.find('.admin-logo').exists()).toBe(true);
    expect(wrapper.findComponent(Shield).exists()).toBe(true);
    expect(wrapper.text()).toContain('Adminpanel');

    // Check navigation buttons
    const buttons = wrapper.findAll('.admin-btn');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].text()).toContain('Legg til nøkkelsted');
    expect(buttons[1].text()).toContain('Legg til faretilstand');
    expect(wrapper.findAllComponents(Plus)).toHaveLength(2);
  });

  it('emits create-marker event when marker button is clicked', async () => {
    const wrapper = mount(AdminHeader);

    const buttons = wrapper.findAll('.admin-btn');
    await buttons[0].trigger('click');

    const emittedMarkerEvents = wrapper.emitted('create-marker');
    expect(emittedMarkerEvents).toBeTruthy();
    expect(emittedMarkerEvents).toHaveLength(1);
  });

  it('emits create-event event when event button is clicked', async () => {
    const wrapper = mount(AdminHeader);

    const buttons = wrapper.findAll('.admin-btn');
    await buttons[1].trigger('click');

    const emittedEventEvents = wrapper.emitted('create-event');
    expect(emittedEventEvents).toBeTruthy();
    expect(emittedEventEvents).toHaveLength(1);
  });
});
