import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, it, expect } from 'vitest';
import FormSelect from '../../common/FormSelect.vue';

describe('FormSelect.vue', () => {
  it('renders correctly with required props', () => {
    const wrapper = mount(FormSelect, {
      props: {
        id: 'test-select',
        label: 'Test Label',
        options: [
          { value: 'option1', text: 'Option 1' },
          { value: 'option2', text: 'Option 2' },
        ],
      },
    });

    // Check if the label is rendered
    expect(wrapper.find('label').text()).toBe('Test Label');

    // Check if the select element is rendered
    const select = wrapper.find('select');
    expect(select.exists()).toBe(true);
    expect(select.attributes('id')).toBe('test-select');

    // Check if the options are rendered
    const options = wrapper.findAll('option');
    expect(options.length).toBe(2);
    expect(options[0].text()).toBe('Option 1');
    expect(options[1].text()).toBe('Option 2');
  });

  it('emits update:modelValue when an option is selected', async () => {
    const wrapper = mount(FormSelect, {
      props: {
        id: 'test-select',
        options: [
          { value: 'option1', text: 'Option 1' },
          { value: 'option2', text: 'Option 2' },
        ],
      },
    });

    const select = wrapper.find('select');
    await select.setValue('option2');

    // Check if the event is emitted
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['option2']);
  });

  it('applies validation classes based on isValid prop', async () => {
    const wrapper = mount(FormSelect, {
      props: {
        id: 'test-select',
        isValid: true,
      },
    });

    const select = wrapper.find('select');
    expect(select.classes()).toContain('input-success');

    wrapper.setProps({ isValid: false });

    await nextTick();

    expect(select.classes()).toContain('input-error');
  });

  it('renders help text when provided', () => {
    const wrapper = mount(FormSelect, {
      props: {
        id: 'test-select',
        helpText: 'This is a help text',
      },
    });

    const helpText = wrapper.find('.help-text');
    expect(helpText.exists()).toBe(true);
    expect(helpText.text()).toBe('This is a help text');
  });

  it('renders required asterisk when required is true', () => {
    const wrapper = mount(FormSelect, {
      props: {
        id: 'test-select',
        label: 'Test Label',
        required: true,
      },
    });

    const asterisk = wrapper.find('.required');
    expect(asterisk.exists()).toBe(true);
    expect(asterisk.text()).toBe('*');
  });
});
