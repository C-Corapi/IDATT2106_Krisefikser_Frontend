import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import InformationCard from '../../common/InformationCard.vue';

// Mock RouterLink
vi.mock('vue-router', () => ({
  RouterLink: {
    template: '<a><slot /></a>',
  },
}));

describe('InformationCard.vue', () => {
  it('renders correctly with required props', () => {
    const wrapper = mount(InformationCard, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
      },
    });

    // Check if the title and description are rendered
    expect(wrapper.find('.card-title').text()).toBe('Test Title');
    expect(wrapper.find('.card-description').text()).toBe('Test Description');
  });

  it('renders as a link when the link prop is provided', () => {
    const wrapper = mount(InformationCard, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        link: '/test-link',
      },
    });

    // Check if the RouterLink is rendered
    const routerLink = wrapper.find('a');
    expect(routerLink.exists()).toBe(true);
    expect(routerLink.attributes('to')).toBe('/test-link');
  });

  it('renders as a clickable div when no link is provided', () => {
    const wrapper = mount(InformationCard, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
      },
    });

    // Check if the div is rendered
    const cardContainer = wrapper.find('.card-container');
    expect(cardContainer.exists()).toBe(true);

    // Check if the click event is emitted
    cardContainer.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('applies danger styling when the danger prop is true', () => {
    const wrapper = mount(InformationCard, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        danger: true,
      },
    });

    // Check if the danger class is applied
    const cardContainer = wrapper.find('.card-container');
    expect(cardContainer.classes()).toContain('danger');
  });

  it('renders a custom component when the component prop is provided', () => {
    const TestComponent = {
      template: '<div class="test-component">Custom Component</div>',
    };

    const wrapper = mount(InformationCard, {
      props: {
        title: 'Test Title',
        description: 'Test Description',
        component: TestComponent,
      },
    });

    // Check if the custom component is rendered
    const customComponent = wrapper.find('.test-component');
    expect(customComponent.exists()).toBe(true);
    expect(customComponent.text()).toBe('Custom Component');
  });
});
