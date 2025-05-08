import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import UserModal from '@/components/household_and_groups/UserModal.vue';


const user = {
  id: 1,
  email: 'example@test.no',
  firstName: 'Ola',
  lastName: 'Normann',
  latitude: 10,
  longitude: -10,
  role: 'USER',
  householdId: 1,
  locationSharingEnabled: false,
}

describe('UserModal', () => {

  it('renders with props correctly', () => {
    const wrapper = mount(UserModal, {
      props: {
        user
      }
    });

    const modal = wrapper.find('.modal-overlay');
    expect(modal.exists()).toBe(true);

    const display = wrapper.find('.batch-display');
    expect(display.exists()).toBe(true);

    expect(display.text()).toContain(user.firstName);
    expect(display.text()).toContain(user.lastName);
    expect(display.text()).toContain(user.email);
  });

  it('renders with functional close button', () => {
    const wrapper = mount(UserModal, {
      props: {
        user
      }
    });

    const modal = wrapper.find('.modal-overlay');
    expect(modal.exists()).toBe(true);

    const closeButton = wrapper.find('.button');
    expect(closeButton.exists()).toBe(true);

    closeButton.trigger('click');
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.emitted('close')!.length).toBe(1);
  });

});
