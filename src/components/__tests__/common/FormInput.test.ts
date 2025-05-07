import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import FormInput from '../../common/FormInput.vue';

describe('FormInput.vue', () => {
  it('renders correctly with required props', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        label: 'Test Label',
        modelValue: '',
      },
    });

    // Check if the label is rendered
    expect(wrapper.find('label').text()).toBe('Test Label');

    // Check if the input is rendered with the correct id
    const input = wrapper.find('input');
    expect(input.exists()).toBe(true);
    expect(input.attributes('id')).toBe('test-input');
  });

  it('renders placeholder text', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        placeholder: 'Enter text here',
        modelValue: '',
      },
    });

    const input = wrapper.find('input');
    expect(input.attributes('placeholder')).toBe('Enter text here');
  });

  it('emits update:modelValue when input value changes', async () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        modelValue: '',
      },
    });

    const input = wrapper.find('input');
    await input.setValue('New Value');

    // Check if the event is emitted
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['New Value']);
  });

  it('renders asterisk icon when required is true', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        label: 'Test Label',
        modelValue: '',
        required: true,
      },
    });
    // Check if the asterisk icon is rendered
    const span = wrapper.find('label').find('span');
    expect(span.exists()).toBe(true);
    expect(span.text()).toContain('*');
  });

  it('renders validation icons based on isValid prop', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        isValid: true,
      },
    });

    // Check if the valid icon is rendered
    const validIcon = wrapper.find('.valid-icon');
    expect(validIcon.exists()).toBe(true);

    // Check if the invalid icon is not rendered
    const invalidIcon = wrapper.find('.invalid-icon');
    expect(invalidIcon.exists()).toBe(false);
  });

  it('renders password visibility toggle for password inputs', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'password-input',
        type: 'password',
        modelValue: '',
      },
    });

    // Check if the InputVisibility component is rendered
    const visibilityComponent = wrapper.findComponent({ name: 'InputVisibility' });
    expect(visibilityComponent.exists()).toBe(true);
  });

  it('updates input type when password toggle is clicked', async () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'password-input',
        type: 'password',
        modelValue: '',
      },
    });

      // Check if the InputVisibility component is rendered
    const visibilityComponent = wrapper.findComponent({ name: 'InputVisibility' });
    expect(visibilityComponent.exists()).toBe(true);

    // Simulate the toggle visibility action
    const toggle = visibilityComponent.find('#visibility-toggle');
    await toggle.trigger('click');

    // Check if the input type is updated to 'text'
    const input = wrapper.find('input');
    expect(input.attributes('type')).toBe('text');

    // Simulate another toggle
    await toggle.trigger('click');

    // Check if the input type is updated back to 'password'
    expect(input.attributes('type')).toBe('password');

  });


  it('renders help text when provided', () => {
    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        helpText: 'This is a help text',
      },
    });

    // Check if the help text is rendered
    const helpText = wrapper.find('.help-text');
    expect(helpText.exists()).toBe(true);
    expect(helpText.text()).toBe('This is a help text');
  });

  it('renders requirements list when provided', () => {
    const requirements = [
      { text: 'Must be at least 8 characters', isValid: true },
      { text: 'Must include a number', isValid: false },
    ];

    const wrapper = mount(FormInput, {
      props: {
        id: 'test-input',
        requirements,
      },
    });

    // Check if the requirements list is rendered
    const requirementItems = wrapper.findAll('.requirements li');
    expect(requirementItems.length).toBe(2);

    // Check the text and classes of the requirements
    expect(requirementItems[0].text()).toBe('Must be at least 8 characters');
    expect(requirementItems[0].classes()).toContain('valid');

    expect(requirementItems[1].text()).toBe('Must include a number');
    expect(requirementItems[1].classes()).toContain('invalid');
  });
});
