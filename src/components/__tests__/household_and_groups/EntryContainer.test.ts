// Import necessary testing utilities
import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import ListEntry from '../../household_and_groups/ListEntry.vue' // Adjust the path as necessary
import { List, SquarePen } from 'lucide-vue-next';

describe('ListEntry', () => {
  // Test basic rendering with required props
  it('renders correctly with required props', () => {
    const wrapper = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle'
      }
    });

    expect(wrapper.text()).toContain('Test Title');
    expect(wrapper.text()).toContain('Test Subtitle');
    expect(wrapper.find('#entry-title-info').exists()).toBe(false);
    expect(wrapper.find('#remove-button').exists()).toBe(false);
    expect(wrapper.findComponent(SquarePen).exists()).toBe(false);
  });

  // Test rendering with all props
  it('renders correctly with all props', () => {
    const wrapper = mount(ListEntry, {
      props: {
        title: 'Test Title',
        titleInfo: '(Info)',
        subTitle: 'Test Subtitle',
        isEditable: true
      }
    });

    expect(wrapper.text()).toContain('Test Title');
    expect(wrapper.text()).toContain('(Info)');
    expect(wrapper.text()).toContain('Test Subtitle');
    expect(wrapper.find('#entry-title-info').exists()).toBe(true);
    expect(wrapper.find('#remove-button').exists()).toBe(true);
    expect(wrapper.findComponent(SquarePen).exists()).toBe(true);
  });

  // Test titleInfo rendering
  it('conditionally renders titleInfo when provided', () => {
    const wrapper = mount(ListEntry, {
      props: {
        title: 'Test Title',
        titleInfo: 'Additional Info',
        subTitle: 'Test Subtitle'
      }
    });

    expect(wrapper.find('#entry-title-info').exists()).toBe(true);
    expect(wrapper.find('#entry-title-info').text()).toBe('Additional Info');
  });

  // Test edit button
  it('shows edit button only when isEditable is true', async () => {
    // With isEditable = false
    const wrapper1 = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: false
      }
    });

    expect(wrapper1.findComponent(SquarePen).exists()).toBe(false);

    // With isEditable = true
    const wrapper2 = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: true
      }
    });

    expect(wrapper2.findComponent(SquarePen).exists()).toBe(true);
  });

  // Test remove button
  it('shows remove button only when isEditable is true', () => {
    // With isEditable = false
    const wrapper1 = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: false
      }
    });

    expect(wrapper1.find('#remove-button').exists()).toBe(false);

    // With isEditable = true
    const wrapper2 = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: true
      }
    });

    expect(wrapper2.find('#remove-button').exists()).toBe(true);
  });

  // Test edit event
  it('emits edit event when edit button is clicked', async () => {
    const wrapper = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: true
      }
    });

    await wrapper.find('#edit-button').trigger('click');
    expect(wrapper.emitted()).toHaveProperty('edit');
    expect(wrapper.emitted().edit.length).toBe(1);
  });

  // Test remove event
  it('emits remove event when remove button is clicked', async () => {
    const wrapper = mount(ListEntry, {
      props: {
        title: 'Test Title',
        subTitle: 'Test Subtitle',
        isEditable: true
      }
    });

    await wrapper.find('#remove-button').trigger('click');
    expect(wrapper.emitted()).toHaveProperty('remove');
    expect(wrapper.emitted().remove.length).toBe(1);
  });
});
