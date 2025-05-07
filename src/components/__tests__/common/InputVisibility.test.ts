import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import InputVisibility from '../../common/InputVisibility.vue';
import IconEye from '../../icons/IconEye.vue';
import IconEyeSlash from '../../icons/IconEyeSlash.vue';

describe('InputVisibility.vue', () => {
  it('renders the correct initial icon based on the type prop', () => {
    const wrapper = mount(InputVisibility);

    // Check if the IconEyeSlash is rendered initially
    const eyeSlashIcon = wrapper.findComponent(IconEyeSlash);
    expect(eyeSlashIcon.exists()).toBe(true);

    // Ensure IconEye is not rendered initially
    const eyeIcon = wrapper.findComponent(IconEye);
    expect(eyeIcon.exists()).toBe(false);
  });

  it('toggles visibility and emits the correct type', async () => {
    const wrapper = mount(InputVisibility);

    // Initially, the input type should be 'password'

    // Click to toggle visibility
    const eyeSlashIcon = wrapper.findComponent(IconEyeSlash);
    await eyeSlashIcon.trigger('click');

    // Check if IconEye is now rendered
    const eyeIcon = wrapper.findComponent(IconEye);
    expect(eyeIcon.exists()).toBe(true);

    // Check if the emitted event is correct
    expect(wrapper.emitted('update:type')).toBeTruthy();
    expect(wrapper.emitted('update:type')![0]).toEqual(['text']);

    // Click again to toggle back to 'password'
    await eyeIcon.trigger('click');

    // Check if IconEyeSlash is rendered again
    expect(wrapper.findComponent(IconEyeSlash).exists()).toBe(true);

    // Check if the emitted event is correct
    expect(wrapper.emitted('update:type')![1]).toEqual(['password']);
  });

  it('emits the correct type when toggling multiple times', async () => {
    const wrapper = mount(InputVisibility);

    // Toggle visibility multiple times
    const eyeSlashIcon = wrapper.findComponent(IconEyeSlash);
    await eyeSlashIcon.trigger('click'); // First click: 'text'
    await wrapper.findComponent(IconEye).trigger('click'); // Second click: 'password'
    await wrapper.findComponent(IconEyeSlash).trigger('click'); // Third click: 'text'

    // Check emitted events
    const emittedEvents = wrapper.emitted('update:type');
    expect(emittedEvents).toHaveLength(3);
    expect(emittedEvents![0]).toEqual(['text']);
    expect(emittedEvents![1]).toEqual(['password']);
    expect(emittedEvents![2]).toEqual(['text']);
  });
});
