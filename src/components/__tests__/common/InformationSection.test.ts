import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import InformationSection from '../../common/InformationSection.vue';
import InformationCard from '../../common/InformationCard.vue';

vi.mock('vue-router', () => ({
  RouterLink: {
    template: '<a><slot /></a>',
  },
}));

describe('InformationSection.vue', () => {
  it('renders sections with titles, subtitles, descriptions, and list items', () => {
    const sections = [
      {
        title: 'Section 1',
        subtitle: 'Subtitle 1',
        description: 'Description 1',
        listItems: ['Item 1', 'Item 2'],
      },
      {
        title: 'Section 2',
        description: 'Description 2',
      },
    ];

    const wrapper = mount(InformationSection, {
      props: {
        sections,
      },
    });

    // Check if the sections are rendered
    const sectionTitles = wrapper.findAll('.title');
    expect(sectionTitles.length).toBe(2);
    expect(sectionTitles[0].text()).toBe('Section 1');
    expect(sectionTitles[1].text()).toBe('Section 2');

    // Check if the subtitles and descriptions are rendered
    expect(wrapper.find('.subtitle').text()).toBe('Subtitle 1');
    expect(wrapper.find('.description').text()).toBe('Description 1');

    // Check if the list items are rendered
    const listItems = wrapper.findAll('.bullet-list li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].text()).toBe('Item 1');
    expect(listItems[1].text()).toBe('Item 2');
  });

  it('renders a list column with a title, subtitle, and list items', () => {
    const wrapper = mount(InformationSection, {
      props: {
        sections: [],
        listTitle: 'List Title',
        listSubtitle: 'List Subtitle',
        listItems: ['List Item 1', 'List Item 2'],
      },
    });

    // Check if the list column is rendered
    expect(wrapper.find('.list-column .title').text()).toBe('List Title');
    expect(wrapper.find('.list-column .subtitle').text()).toBe('List Subtitle');

    // Check if the list items are rendered
    const listItems = wrapper.findAll('.list-column .bullet-list li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].text()).toBe('List Item 1');
    expect(listItems[1].text()).toBe('List Item 2');
  });

  it('renders an InformationCard when the infoCard prop is provided', () => {
    const infoCard = {
      title: 'Card Title',
      description: 'Card Description',
      link: '/card-link',
    };

    const wrapper = mount(InformationSection, {
      props: {
        sections: [],
        listTitle: 'List Title',
        listSubtitle: 'List Subtitle',
        listItems: ['List Item 1', 'List Item 2'],
        infoCard
      },
    });

    // Check if the InformationCard is rendered
    const informationCard = wrapper.findComponent(InformationCard);
    expect(informationCard.exists()).toBe(true);

    // Check if the props are passed correctly
    expect(informationCard.props('title')).toBe('Card Title');
    expect(informationCard.props('description')).toBe('Card Description');
    expect(informationCard.props('link')).toBe('/card-link');
  });
});
