import { mount, VueWrapper } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import MapAdminItem from '@/components/map/MapAdminItem.vue';
import AlertModal from '@/components/common/AlertModal.vue';
import FeedbackModal from '@/components/common/FeedbackModal.vue';
import InfoModal from '@/components/common/InfoModal.vue';
import type { Marker, MarkerCategory } from '@/types/Marker';
import type { Event } from '@/types/Event';
import { createBlankEvent, EVENT_CATEGORIES, CRISIS_LEVELS } from '@/types/Event';
import { createMarker, updateMarker, deleteMarker } from '@/api/mapMarker';
import { createEvent, updateEvent, deleteEvent } from '@/api/mapEvent';
import { validateText } from '@/util/mapValidation';

// Mock API and validation functions
vi.mock('@/api/mapMarker', () => ({
  createMarker: vi.fn().mockResolvedValue({}),
  updateMarker: vi.fn().mockResolvedValue({}),
  deleteMarker: vi.fn().mockResolvedValue({}),
}));

vi.mock('@/api/mapEvent', () => ({
  createEvent: vi.fn().mockResolvedValue({}),
  updateEvent: vi.fn().mockResolvedValue({}),
  deleteEvent: vi.fn().mockResolvedValue({}),
}));

vi.mock('@/util/mapValidation', () => ({
  validateText: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
  validateLatitude: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
  validateLongitude: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
  validateRadius: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
  validateStartTime: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
  validateEndTime: vi.fn().mockReturnValue({ isValid: true, errorMessage: '' }),
}));

describe('MapAdminItem.vue', () => {
  let marker: Marker;
  let event: Event;
  let wrapper: VueWrapper<any>;

  beforeEach(() => {
    // Initialize mock data
    marker = {
      id: 1,
      name: 'Hospital',
      description: 'Main hospital',
      latitude: 59.9139,
      longitude: 10.7522,
      category: 'SYKEHUS' as MarkerCategory,
    };

    event = {
      id: 2,
      description: 'Flood warning',
      eventCategory: 'OVERSVØMMELSE',
      latitude: 59.9139,
      longitude: 10.7522,
      radius: 1000,
      crisisLevel: 'MEDIUM',
      startTime: new Date('2025-05-07T10:00:00'),
      endTime: new Date('2025-05-07T12:00:00'),
    };

    // Reset mocks
    vi.clearAllMocks();
  });

  it('renders marker form in edit mode and saves updated marker', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: marker,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Verify form inputs
    expect(wrapper.find('.container').exists()).toBe(true);
    expect(wrapper.find('input#marker-name').exists()).toBe(true);
    expect(wrapper.find('input#marker-name').element.getAttribute('value')).toBe('Hospital');
    expect(wrapper.find('input#marker-description').exists()).toBe(true);
    expect(wrapper.find('input#marker-latitude').exists()).toBe(true);
    expect(wrapper.find('input#marker-longitude').exists()).toBe(true);
    expect(wrapper.find('select#marker-category').exists()).toBe(true);

    // Modify form inputs
    await wrapper.find('input#marker-name').setValue('Updated Hospital');
    await wrapper.find('input#marker-description').setValue('Updated main hospital');
    await wrapper.find('input#marker-latitude').setValue('60.1234');
    await wrapper.find('input#marker-longitude').setValue('11.5678');
    await wrapper.find('select#marker-category').setValue('BRANNSTASJON');
    await wrapper.vm.$nextTick();

    // Trigger save
    await wrapper.find('.admin-btn.save').trigger('click');
    await wrapper.vm.$nextTick();

    // Verify API call and emit
    expect(updateMarker).toHaveBeenCalledWith({
      id: 1,
      name: 'Updated Hospital',
      description: 'Updated main hospital',
      latitude: 60.1234,
      longitude: 11.5678,
      category: 'BRANNSTASJON',
    });
    expect(wrapper.emitted('update:selectedItem')).toBeTruthy();
    expect(wrapper.emitted('update:selectedItem')![0]).toEqual([
      {
        id: 1,
        name: 'Updated Hospital',
        description: 'Updated main hospital',
        latitude: 60.1234,
        longitude: 11.5678,
        category: 'BRANNSTASJON',
      },
    ]);
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toBe('Oppdatert, refresh nettside for å se');
  });

  it('renders event form in edit mode and saves updated event', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: event,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: true,
      },
    });

    // Verify form inputs
    expect(wrapper.find('.container').exists()).toBe(true);
    expect(wrapper.find('select#event-title').exists()).toBe(true);
    expect(wrapper.find('input#event-description').exists()).toBe(true);
    expect(wrapper.find('input#event-latitude').exists()).toBe(true);
    expect(wrapper.find('input#event-longitude').exists()).toBe(true);
    expect(wrapper.find('input#event-radius').exists()).toBe(true);
    expect(wrapper.find('input#event-start-time').exists()).toBe(true);
    expect(wrapper.find('input#event-end-time').exists()).toBe(true);
    expect(wrapper.findAll('.crisis-level').length).toBe(Object.keys(CRISIS_LEVELS).length);

    // Modify form inputs
    await wrapper.find('select#event-title').setValue('JORDSKJELV');
    await wrapper.find('input#event-description').setValue('Updated flood warning');
    await wrapper.find('input#event-latitude').setValue('60.1234');
    await wrapper.find('input#event-longitude').setValue('11.5678');
    await wrapper.find('input#event-radius').setValue('1500');
    await wrapper.findAll('.crisis-level')[2].trigger('click'); // Select 'HIGH'
    await wrapper.vm.$nextTick();

    // Trigger save
    await wrapper.find('.admin-btn.save').trigger('click');
    await wrapper.vm.$nextTick();

    // Verify API call and emit
    expect(updateEvent).toHaveBeenCalledWith(expect.objectContaining({
      id: 2,
      description: 'Updated flood warning',
      eventCategory: 'JORDSKJELV',
      latitude: 60.1234,
      longitude: 11.5678,
      radius: '1500',
      crisisLevel: 'HIGH',
    }));

    expect(wrapper.emitted('update:selectedItem')).toBeTruthy();
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toBe('Oppdatering vellykket');
  });

  it('renders blank marker form when createMarker is true', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: null,
        createMarker: true,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Verify form inputs
    expect(wrapper.find('.container').exists()).toBe(true);
    expect(wrapper.find('input#marker-name').element.getAttribute('value')).toBe('');
    expect(wrapper.find('input#marker-description').element.getAttribute('value')).toBe('');
    expect(wrapper.find('input#marker-latitude').element.getAttribute('value')).toBe('0');
    expect(wrapper.find('input#marker-longitude').element.getAttribute('value')).toBe('0');
    expect(wrapper.find('select#marker-category').element.getAttribute('value')).toBe('SYKEHUS');

    // Fill form and save
    await wrapper.find('input#marker-name').setValue('New Hospital');
    await wrapper.find('input#marker-description').setValue('New hospital');
    await wrapper.find('input#marker-latitude').setValue('59.9139');
    await wrapper.find('input#marker-longitude').setValue('10.7522');
    await wrapper.find('select#marker-category').setValue('BRANNSTASJON');
    await wrapper.vm.$nextTick();

    // Trigger save
    await wrapper.find('.admin-btn.save').trigger('click');
    await wrapper.vm.$nextTick();

    // Verify API call
    expect(createMarker).toHaveBeenCalledWith({
      name: 'New Hospital',
      description: 'New hospital',
      latitude: 59.9139,
      longitude: 10.7522,
      category: 'BRANNSTASJON',
    });
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toBe('Lagret, refresh nettside for å se');
  });


  it('shows error feedback modal on invalid input', async () => {
    vi.mocked(validateText).mockReturnValue({ isValid: false, errorMessage: 'Ugyldig beskrivelse' });

    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: marker,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Trigger save
    await wrapper.find('.admin-btn.save').trigger('click');
    await wrapper.vm.$nextTick();

    // Verify feedback modal
    expect(wrapper.findComponent(FeedbackModal).exists()).toBe(true);
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('error');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toContain('Ugyldig beskrivelse');
    expect(updateMarker).not.toHaveBeenCalled();
  });

  it('restores original marker data on restore button click', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: marker,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Modify form input
    await wrapper.find('input#marker-name').setValue('Modified Hospital');
    await wrapper.find('input#marker-description').setValue('Modified description');
    await wrapper.vm.$nextTick();

    // Trigger restore
    await wrapper.find('.admin-btn.restore').trigger('click');
    await wrapper.vm.$nextTick();
    // Verify restored values
    expect(wrapper.find('input#marker-name').element.getAttribute('value')).toBe('Hospital');
    expect(wrapper.find('input#marker-description').element.getAttribute('value')).toBe('Main hospital');
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toBe('Gjennopprettet');
  });

  it('opens alert modal on delete button click and deletes marker on confirm', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: marker,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Trigger delete
    await wrapper.find('.admin-btn.delete').trigger('click');
    await wrapper.vm.$nextTick();

    // Verify alert modal
    expect(wrapper.findComponent(AlertModal).exists()).toBe(true);
    expect(wrapper.findComponent(AlertModal).props('title')).toBe('Bekreft sletting');

    // Confirm deletion
    await wrapper.findComponent(AlertModal).vm.$emit('confirm');
    await wrapper.vm.$nextTick();

    // Verify API call and emit
    expect(deleteMarker).toHaveBeenCalledWith(marker.id);
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toBe('Slettet');
  });

  it('toggles crisis level for event and updates form', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: event,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Verify initial crisis level
    expect(wrapper.findAll('.crisis-level')[1].classes()).toContain('active-crisis-level'); // MEDIUM

    // Toggle to HIGH
    await wrapper.findAll('.crisis-level')[2].trigger('click'); // Select 'HIGH'
    await wrapper.vm.$nextTick();

    // Verify updated crisis level
    expect(wrapper.findAll('.crisis-level')[2].classes()).toContain('active-crisis-level');
    expect(wrapper.findAll('.crisis-level')[1].classes()).not.toContain('active-crisis-level');
    expect(wrapper.find('input#event-description').element.getAttribute('value')).toBe('Flood warning'); // Other fields unchanged
  });

  it('resets form when refreshItemToEdit is true', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: marker,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Verify initial state
    expect(wrapper.find('.container').exists()).toBe(true);

    // Update props to refresh
    await wrapper.setProps({ itemToEdit: null, refreshItemToEdit: true });
    await wrapper.vm.$nextTick();

    // Verify form is reset
    expect(wrapper.find('.container').exists()).toBe(false);
    expect(wrapper.vm.localItem).toBe(null);
    expect(wrapper.vm.editMode).toBe(false);
    expect(wrapper.vm.createMode).toBe(false);
  });

  it('displays InfoModal for event position', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        itemToEdit: event,
        createMarker: false,
        createEvent: false,
        refreshItemToEdit: false,
      },
    });

    // Verify InfoModal exists
    expect(wrapper.findComponent(InfoModal).exists()).toBe(true);
    expect(wrapper.findComponent(InfoModal).props('text')).toContain('Koordinatene må være i Norge');
  });
});

