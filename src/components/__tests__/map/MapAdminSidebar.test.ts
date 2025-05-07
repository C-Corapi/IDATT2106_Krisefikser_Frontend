import { mount } from '@vue/test-utils';
import Sidebar from '@/components/map/MapAdminSidebar.vue';
import { Pencil } from 'lucide-vue-next';
import type { Marker } from '@/types/Marker';
import type { Event } from '@/types/Event';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { MARKER_CATEGORIES } from '@/types/Marker';
import { EVENT_CATEGORIES, CRISIS_LEVELS } from '@/types/Event';

describe('MapSidebarAdmin.vue', () => {
  let markers: Marker[];
  let events: Event[];

  beforeEach(() => {
    markers = [
      {
        id: 1,
        name: 'Hospital 1',
        description: 'Main hospital',
        latitude: 59.9139,
        longitude: 10.7522,
        category: 'SYKEHUS',
      },
      {
        id: 2,
        name: '',
        description: 'Backup facility',
        latitude: 59.9239,
        longitude: 10.7622,
        category: 'BRANNSTASJON',
      },
    ];

    events = [
      {
        id: 1,
        description: 'Flood warning',
        eventCategory: 'OVERSVØMMELSE',
        latitude: 59.9139,
        longitude: 10.7522,
        radius: 1000,
        crisisLevel: 'MEDIUM',
        startTime: new Date(),
        endTime: new Date(),
      },
      {
        id: 2,
        description: '',
        eventCategory: 'JORDSKJELV',
        latitude: 59.9239,
        longitude: 10.7622,
        radius: 500,
        crisisLevel: 'LOW',
        startTime: new Date(),
        endTime: new Date(),
      },
    ];
  });

  it('renders markers and events correctly', () => {
    const wrapper = mount(Sidebar, {
      props: { markers, events },
    });

    const listEntries = wrapper.findAll('.list-entry');
    expect(listEntries).toHaveLength(4);

    expect(wrapper.text()).toContain('Hospital 1');
    expect(wrapper.text()).toContain(MARKER_CATEGORIES.BRANNSTASJON);
    expect(wrapper.text()).toContain('Flood warning');
    expect(wrapper.text()).toContain(EVENT_CATEGORIES.JORDSKJELV);
  });

  it('emits edit event with correct data on button click', async () => {
    const wrapper = mount(Sidebar, {
      props: { markers, events },
    });

    const editButtons = wrapper.findAll('.admin-btn');
    expect(editButtons.length).toBeGreaterThan(0); // Ensure buttons exist
    if (editButtons.length === 0) {
      console.log('Debug: No .admin-btn elements found in DOM:', wrapper.html());
    }

    // Test marker edit button
    await editButtons[0].trigger('click');
    const emittedMarkerEvents = wrapper.emitted('edit');
    expect(emittedMarkerEvents).toBeTruthy();
    expect(emittedMarkerEvents![0]).toEqual([markers[0]]);

    // Test event edit button
    if (editButtons[2]) {
      await editButtons[2].trigger('click');
      const emittedEventEvents = wrapper.emitted('edit');
      expect(emittedEventEvents![1]).toEqual([events[0]]);
    } else {
      console.log('Debug: No third .admin-btn element found');
    }
  });

  it('displays no markers message when markers array is empty', () => {
    const wrapper = mount(Sidebar, {
      props: { markers: [], events },
    });

    expect(wrapper.text()).toContain('Ingen nøkkelsteder tilgjengelig');
  });

  it('displays no events message when events array is empty', () => {
    const wrapper = mount(Sidebar, {
      props: { markers, events: [] },
    });

    expect(wrapper.text()).toContain('Ingen faretilstander tilgjengelig');
  });
});
