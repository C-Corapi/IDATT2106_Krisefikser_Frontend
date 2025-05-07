import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import AlertModal from '../../common/AlertModal.vue'; // Adjust the path as necessary
import FormInput from '../../common/FormInput.vue';

describe('AlertModal.vue', () => {
  it('renders correctly with required props', () => {
    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
      },
    });

    // Check if the title and description are rendered
    expect(wrapper.find('.alert-title').text()).toBe('Test Title');
    expect(wrapper.find('.modal-body p').text()).toBe('Test Description');
  });

  it('renders confirm and close buttons', () => {
    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        confirmText: 'Confirm',
      },
    });

    // Check if the confirm button is rendered
    const confirmButton = wrapper.find('button[type="submit"]');
    expect(confirmButton.exists()).toBe(true);
    expect(confirmButton.text()).toBe('Confirm');

    // Check if the close button is rendered
    const closeButton = wrapper.find('.close-button');
    expect(closeButton.exists()).toBe(true);
    expect(closeButton.text()).toBe('Lukk');
  });

  it('emits close event when close button is clicked', async () => {
    const wrapper = mount(AlertModal);

    const closeButton = wrapper.find('.close-button');
    await closeButton.trigger('click');

    // Check if the close event is emitted
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.emitted('close')!.length).toBe(1);
  });

  it('renders FormInput when inputLabel is provided', () => {
    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        inputLabel: 'Test Input Label',
      },
    });

    // Check if the FormInput component is rendered
    const formInput = wrapper.findComponent(FormInput);
    expect(formInput.exists()).toBe(true);

    // Check if the label is passed correctly
    expect(formInput.props('label')).toBe('Test Input Label');
  });

  it('does not render FormInput when isRequestSent is true', () => {
    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        inputLabel: 'Test Input Label',
        isRequestSent: true,
      },
    });

    // Check if the FormInput component is not rendered
    const formInput = wrapper.findComponent(FormInput);
    expect(formInput.exists()).toBe(false);
  });

  it('validates input and emits confirm event on valid input', async () => {
    const mockValidation = vi.fn().mockReturnValue(true);

    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        inputLabel: 'Test Input Label',
        inputValidation: mockValidation,
        confirmText: 'Confirm',
      },
    });

    const formInput = wrapper.findComponent(FormInput);
    await formInput.vm.$emit('update:modelValue', 'Valid Input');

    const confirmButton = wrapper.find('button[type="submit"]');
    await confirmButton.trigger('submit');

    // Check if the validation function was called
    expect(mockValidation).toHaveBeenCalledWith('Valid Input');

    // Check if the confirm event is emitted
    expect(wrapper.emitted('confirm')).toBeTruthy();
    expect(wrapper.emitted('confirm')![0]).toEqual(['Valid Input']);
  });

  it('does not emit confirm event on invalid input', async () => {
    const mockValidation = vi.fn().mockReturnValue(false);

    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        inputLabel: 'Test Input Label',
        inputValidation: mockValidation,
        confirmText: 'Confirm',
      },
    });

    const formInput = wrapper.findComponent(FormInput);
    await formInput.vm.$emit('update:modelValue', 'Invalid Input');

    const confirmButton = wrapper.find('button[type="submit"]');
    await confirmButton.trigger('submit');

    // Check if the validation function was called
    expect(mockValidation).toHaveBeenCalledWith('Invalid Input');

    // Check if the confirm event is not emitted
    expect(wrapper.emitted('confirm')).toBeFalsy();
  });

  it('emits confirm event without input when inputLabel is not provided', async () => {
    const wrapper = mount(AlertModal, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        confirmText: 'Confirm',
      },
    });

    const confirmButton = wrapper.find('button[type="submit"]');
    await confirmButton.trigger('submit');

    // Check if the confirm event is emitted with an empty string
    expect(wrapper.emitted('confirm')).toBeTruthy();
    expect(wrapper.emitted('confirm')![0]).toEqual(['']);
  });
});
