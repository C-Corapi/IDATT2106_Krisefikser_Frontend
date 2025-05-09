import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import CreateItemModal from '../../storage/CreateItemModal.vue';

describe('CreateItemModal', () => {

  it('renders correctly with required props', () => {
    const wrapper = mount(CreateItemModal, {
          props: {
            isOpen: true,
            units: ['KG', 'GRAM'],
            category: 'FOOD'
          },
   });

   const modalOverlay = wrapper.find('.modal-overlay');
   expect(modalOverlay.exists()).toBe(true);
   expect(modalOverlay.isVisible()).toBe(true);
  });

  it('renders with close and confirm buttons', () => {
    const wrapper = mount(CreateItemModal, {
      props: {
        isOpen: true,
        units: ['KG', 'GRAM'],
        category: 'FOOD'
      },
    });

    const confirmButton = wrapper.find('button[type="submit"]');
    expect(confirmButton.exists()).toBe(true);
    expect(confirmButton.text()).toBe('Legg til');

    const closeButton = wrapper.find('.modal-button');
    expect(closeButton.exists()).toBe(true);
    expect(closeButton.text()).toBe('Lukk');
  });

  it('renders with correct input fields', () => {
    const wrapper = mount(CreateItemModal, {
      props: {
        isOpen: true,
        units: ['KG', 'GRAM'],
        category: 'FOOD'
      },
    });

    const itemName = wrapper.find('#item-name');
    expect(itemName.exists()).toBe(true);

    const amount = wrapper.find('#item-amount');
    expect(amount.exists()).toBe(true);

    const expirationDate = wrapper.find('#item-expiration-date');
    expect(expirationDate.exists()).toBe(true);
  });

  it('renders with correct input fields when selecting custom item', async () => {
    const wrapper = mount(CreateItemModal, {
      props: {
        isOpen: true,
        units: ['KG', 'GRAM'],
        category: 'FOOD'
      },
    });

    const select = wrapper.findComponent({ name: 'FormSelect' });
    await select.vm.$emit('update:model-value', 'Custom');
    await wrapper.vm.$nextTick();

    const itemName = wrapper.find('#item-name-custom');
    expect(itemName.exists()).toBe(true);

    const unit = wrapper.find('#item-unit');
    expect(unit.exists()).toBe(true);

    const amount = wrapper.find('#item-amount');
    expect(amount.exists()).toBe(true);

    const expirationDate = wrapper.find('#item-expiration-date');
    expect(expirationDate.exists()).toBe(true);
  });

  it('should close modal if close button is pressed', () => {
    const wrapper = mount(CreateItemModal, {
      props: {
        isOpen: true,
        units: ['KG', 'GRAM'],
        category: 'FOOD'
      },
    });

    const modalOverlay = wrapper.find('.modal-overlay');
    expect(modalOverlay.exists()).toBe(true);

    const closeButton = wrapper.find('.modal-button');
    expect(closeButton.exists()).toBe(true);
    closeButton.trigger('click');

    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.emitted('close')!.length).toBe(1);
  });
});



