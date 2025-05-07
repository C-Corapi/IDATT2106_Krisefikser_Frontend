import { mount } from '@vue/test-utils';
import MapSidebar from '@/components/map/MapSidebar.vue';
import { EMOJI_MAP } from '@/util/useMapIcons';
import { describe, expect, it, vi } from 'vitest';

describe('MapSidebar.vue', () => {
  // Test setup for marker and event filters
  const markerFilters = {
    PERSON: true,
    HJEM: false,
  };

  const eventFilters = {
    LANDSLIDE: true,
    FLOOD: false,
  };

  // Helper function to create the component wrapper
  const createWrapper = (menuSelection = { markers: true, events: true }) => {
    return mount(MapSidebar, {
      props: {
        menuSelection,
        markerCategoryFilters: { ...markerFilters },
        eventCategoryFilters: { ...eventFilters },
      },
    });
  };

  it('renders both marker and event sections when both are enabled', () => {
    const wrapper = createWrapper();

    // Verify sections for both markers and events are rendered
    expect(wrapper.text()).toContain('Nøkkelsteder');
    expect(wrapper.text()).toContain('Faretilstander');
  });

  it('toggles all marker checkboxes when showMarkers is toggled', async () => {
    const wrapper = createWrapper();
    const toggle = wrapper.findAll('input[type="checkbox"]')[0]; // First is showMarkers

    // Toggle showMarkers to false
    await toggle.setValue(false);

    const markerCheckboxes = wrapper.findAll('input[type="checkbox"]').filter((checkbox) =>
      checkbox.attributes().id?.startsWith('marker')
    );

    // Verify that all marker checkboxes reflect the showMarkers state
    markerCheckboxes.forEach((checkbox) => {
      expect((checkbox.element as HTMLInputElement).checked).toBe(false); // All should be unchecked
    });
  });

  it('toggles all event checkboxes when showEvents is toggled', async () => {
    const wrapper = createWrapper();
    const toggle = wrapper.findAll('input[type="checkbox"]')[1]; // Second is showEvents

    // Toggle showEvents to false
    await toggle.setValue(false);

    const eventCheckboxes = wrapper.findAll('input[type="checkbox"]').filter((checkbox) =>
      checkbox.attributes().id?.startsWith('event')
    );

    // Verify that all event checkboxes reflect the showEvents state
    eventCheckboxes.forEach((checkbox) => {
      expect((checkbox.element as HTMLInputElement).checked).toBe(false); // All should be unchecked
    });
  });

  it('displays correct emojis for each category', () => {
    const wrapper = createWrapper();

    // Check for the correct emojis for each marker category
    Object.keys(markerFilters).forEach((category) => {
      if (EMOJI_MAP[category as keyof typeof EMOJI_MAP]) {
        expect(wrapper.html()).toContain(EMOJI_MAP[category as keyof typeof EMOJI_MAP]);
      }
    });
  });
});
