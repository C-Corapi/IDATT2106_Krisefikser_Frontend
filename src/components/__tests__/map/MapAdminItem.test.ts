import MapAdminItem from '@/components/map/MapAdminItem.vue';

import { mount, VueWrapper } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import AlertModal from '@/components/common/AlertModal.vue';
import FormInput from '@/components/common/FormInput.vue';
import FormSelect from '@/components/common/FormSelect.vue';
import FeedbackModal from '@/components/common/FeedbackModal.vue';
import type { Marker } from '@/types/Marker';
import type { Event } from '@/types/Event';
import { createBlankEvent, EVENT_CATEGORIES } from '@/types/Event';
import { createMarker, updateMarker, deleteMarker } from '@/api/mapMarker';
import { createEvent, updateEvent, deleteEvent } from '@/api/mapEvent';
import { validateText, validateLatitude, validateLongitude, validateRadius, validateStartTime, validateEndTime } from '@/util/mapValidation';

function formatDateInput(date: Date | string | null): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return ''; // Handle invalid dates

  // Get local time components in the desired timezone (CEST in this case)
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  // Return in YYYY-MM-DDTHH:mm format
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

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
      category: 'SYKEHUS',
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

  it('edits and verifies marker details after selecting from list and saving', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: marker,
        createMarker: false,
        createEvent: false,
        isEditing: false,
      },
    });

    // Verify form inputs are rendered
    expect(wrapper.find('input#marker-name').exists()).toBe(true);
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

    // Verify API call with updated marker data
    expect(updateMarker).toHaveBeenCalledWith({
      id: 1,
      name: 'Updated Hospital',
      description: 'Updated main hospital',
      latitude: 60.1234,
      longitude: 11.5678,
      category: 'BRANNSTASJON',
    });
  });

  it('renders event form when selectedItem is an event', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: event,
        createMarker: false,
        createEvent: false,
        isEditing: true,
      },
    });
  });

  it('renders blank marker form when createMarker is true', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: null,
        createMarker: true,
        createEvent: false,
        isEditing: true,
      },
    });

    expect(wrapper.find('.container').exists()).toBe(true);
    expect(wrapper.find('input#marker-name').element.getAttribute('value')).toBe('');
    expect(wrapper.find('select#marker-category').element.getAttribute('value')).toBe('SYKEHUS');
  });

  it('renders blank event form when createEvent is true', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: null,
        createMarker: false,
        createEvent: true,
        isEditing: true,
      },
    });

    expect(wrapper.find('.container').exists()).toBe(true);
    expect(wrapper.find('input#event-description').element.getAttribute('value')).toBe('');
    expect(wrapper.find('select#event-title').element.getAttribute('value')).toBe('');
    expect(wrapper.find('input#event-radius').element.getAttribute('value')).toBe('0');
  });

  it('emits create event and calls createEvent on save for new event', async () => {
    const newEvent = createBlankEvent();
    newEvent.description = 'New event';
    newEvent.eventCategory = 'JORDSKJELV';
    newEvent.latitude = 59.9139;
    newEvent.longitude = 10.7522;
    newEvent.radius = 500;
    newEvent.crisisLevel = 'LOW';
    newEvent.startTime = new Date(Date.now() - 3600000); // 1 hour ago
    newEvent.endTime = new Date(Date.now() + 3600000); // 1 hour later

    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: null,
        createMarker: false,
        createEvent: true,
        isEditing: true,
      },
    });

    // Simulate form input
    await wrapper.find('select#event-title').setValue('JORDSKJELV');
    await wrapper.find('input#event-description').setValue('New event');
    await wrapper.find('input#event-latitude').setValue(59.9139);
    await wrapper.find('input#event-longitude').setValue(10.7522);
    await wrapper.find('input#event-radius').setValue(500);
    await wrapper.find('.crisis-level').trigger('click'); // Select crisis level

    // Set start and end time inputs
    const startTimeStr = formatDateInput(newEvent.startTime); // Use formatDateInput to get correct format
    const endTimeStr = formatDateInput(newEvent.endTime);
    await wrapper.find('input#event-start-time').setValue(startTimeStr);
    await wrapper.find('input#event-end-time').setValue(endTimeStr);

    await wrapper.find('.admin-btn.save').trigger('click');
    expect(createEvent).toHaveBeenCalled();
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
  });

  it('shows feedback modal with error on invalid input', async () => {
    vi.mocked(validateText).mockReturnValue({ isValid: false, errorMessage: 'Invalid description' });

    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: marker,
        createMarker: false,
        createEvent: false,
        isEditing: true,
      },
    });

    await wrapper.find('.admin-btn.save').trigger('click');
    expect(wrapper.findComponent(FeedbackModal).exists()).toBe(true);
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('error');
    expect(wrapper.findComponent(FeedbackModal).props('message')).toContain('Invalid description');
  });

  it('restores original marker data on restore button click', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: marker,
        createMarker: false,
        createEvent: false,
        isEditing: true,
      },
    });

    // Modify form input
    await wrapper.find('input#marker-name').setValue('Modified Hospital');
    await wrapper.find('.admin-btn.restore').trigger('click');

    expect(wrapper.find('input#marker-name').element.getAttribute('value')).toBe('Hospital');
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
  });

  it('opens alert modal on delete button click and deletes on confirm', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: marker,
        createMarker: false,
        createEvent: false,
        isEditing: true,
      },
    });

    await wrapper.find('.admin-btn.delete').trigger('click');
    expect(wrapper.findComponent(AlertModal).exists()).toBe(true);

    await wrapper.findComponent(AlertModal).vm.$emit('confirm');
    expect(deleteMarker).toHaveBeenCalledWith(marker.id);
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.findComponent(FeedbackModal).props('type')).toBe('success');
  });

  it('toggles crisis level for event', async () => {
    wrapper = mount(MapAdminItem, {
      props: {
        selectedItem: event,
        createMarker: false,
        createEvent: false,
        isEditing: true,
      },
    });

    const crisisLevel = wrapper.findAll('.crisis-level')[1]; // Select 'HIGH'
    await crisisLevel.trigger('click');
    expect(wrapper.find('input#event-description').element.getAttribute('value')).toBe('Flood warning'); // Ensure other fields unchanged
    expect(wrapper.findComponent(FeedbackModal).exists()).toBe(false); // No feedback modal for crisis level change
  });
});
