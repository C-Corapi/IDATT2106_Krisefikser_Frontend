import { describe, test, expect, vi, beforeEach } from 'vitest';

vi.mock('../client/wsClient', () => ({
  wsClientSubscriptions: {
    subscribeToTopic: vi.fn(), // mock subscribeToTopic method
  }, ...vi.importActual('../client/wsClient'),  // Import actual methods to avoid overwriting everything
  publishMessage: vi.fn(),
}))

import { apiClient } from '../client/apiClient';
import * as apiMapEvent from '../mapEvent';
import { events } from '../mapEvent';
import * as wsClient from '../client/wsClient';
import type { EventCategories, CrisisLevels } from '@/types/Event';

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    delete: vi.fn().mockResolvedValue({ data: 'ok' }),
    get: vi.fn().mockResolvedValue({ data: 'ok' }),
    post: vi.fn().mockResolvedValue({ data: 'ok' }),
    patch: vi.fn().mockResolvedValue({ data: 'ok' }),
  },
}));

describe('Map Events', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should subscribe to /topic/events with a message handler', () => {
    const mockSubscribe = vi.fn()
    vi.spyOn(wsClient.wsClientSubscriptions, 'subscribeToTopic').mockImplementation(mockSubscribe)

    apiMapEvent.subscribeToEvents()

    expect(mockSubscribe).toHaveBeenCalledWith('/topic/events', expect.any(Function))
  })

  test('Get all events', async () => {
    const mockEventData = [
      {
        id: 1,
        description: 'Test Event',
        eventCategory: 'FIRE' as EventCategories,
        latitude: 10,
        longitude: 20,
        radius: 100,
        crisisLevel: 'HIGH' as CrisisLevels,
        startTime: '2025-01-01T00:00:00Z',
        endTime: '2025-01-01T02:00:00Z',
      }
    ];

    vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: mockEventData,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {},
    });

    await apiMapEvent.getAllEvents();

    expect(apiClient.get).toHaveBeenCalledWith('/event/get-all');
    expect(events.value).toHaveLength(1);
    expect(events.value[0]).toMatchObject({
      id: 1,
      description: 'Test Event',
      eventCategory: 'FIRE',
      crisisLevel: 'HIGH',
      latitude: 10,
      longitude: 20,
      radius: 100,
    });
    expect(events.value[0].startTime instanceof Date).toBe(true);
  });

  test('Publish event', async () => {
    const mockEventData = {
        id: 1,
        description: 'Test Event',
        eventCategory: 'FIRE' as EventCategories,
        latitude: 10,
        longitude: 20,
        radius: 100,
        crisisLevel: 'HIGH' as CrisisLevels,
        startTime: new Date('2025-01-01T00:00:00Z'),
        endTime: new Date('2025-01-01T02:00:00Z'),
      };

      const wsClientSpy = vi.spyOn(wsClient, 'publishMessage').mockImplementation(() => {});

      await apiMapEvent.publishEvent(mockEventData, 'DELETE');

      expect(wsClientSpy).toHaveBeenCalledTimes(1);
  });

  test('Update event', async () => {
    const mockEventData = {
        id: 1,
        description: 'Test Event',
        eventCategory: 'FIRE' as EventCategories,
        latitude: 10,
        longitude: 20,
        radius: 100,
        crisisLevel: 'HIGH' as CrisisLevels,
        startTime: new Date('2025-01-01T00:00:00Z'),
        endTime: new Date('2025-01-01T02:00:00Z'),
      };

      const wsClientSpy = vi.spyOn(wsClient, 'publishMessage').mockImplementation(() => {});

      await apiMapEvent.updateEvent(mockEventData);

      expect(wsClientSpy).toHaveBeenCalledTimes(1);
      expect(wsClientSpy).toHaveBeenCalledWith('/app/admin/events', expect.any(String));

      const jsonPayload = JSON.parse(wsClientSpy.mock.calls[0][1]);
      expect(jsonPayload.eventOperation).toBe('UPDATE');
  });

  test('Create event', async () => {
    const mockEventData = {
        id: 1,
        description: 'Test Event',
        eventCategory: 'FIRE' as EventCategories,
        latitude: 10,
        longitude: 20,
        radius: 100,
        crisisLevel: 'HIGH' as CrisisLevels,
        startTime: new Date('2025-01-01T00:00:00Z'),
        endTime: new Date('2025-01-01T02:00:00Z'),
      };

      const wsClientSpy = vi.spyOn(wsClient, 'publishMessage').mockImplementation(() => {});

      await apiMapEvent.createEvent(mockEventData);

      expect(wsClientSpy).toHaveBeenCalledTimes(1);
      expect(wsClientSpy).toHaveBeenCalledWith('/app/admin/events', expect.any(String));

      const jsonPayload = JSON.parse(wsClientSpy.mock.calls[0][1]);
      expect(jsonPayload.eventOperation).toBe('CREATE');
  });

  test('Delete event', async () => {
    const mockEventData = {
        id: 1,
        description: 'Test Event',
        eventCategory: 'FIRE' as EventCategories,
        latitude: 10,
        longitude: 20,
        radius: 100,
        crisisLevel: 'HIGH' as CrisisLevels,
        startTime: new Date('2025-01-01T00:00:00Z'),
        endTime: new Date('2025-01-01T02:00:00Z'),
      };

      const wsClientSpy = vi.spyOn(wsClient, 'publishMessage').mockImplementation(() => {});

      await apiMapEvent.deleteEvent(mockEventData);

      expect(wsClientSpy).toHaveBeenCalledTimes(1);
      expect(wsClientSpy).toHaveBeenCalledWith('/app/admin/events', expect.any(String));

      const jsonPayload = JSON.parse(wsClientSpy.mock.calls[0][1]);
      expect(jsonPayload.eventOperation).toBe('DELETE');
  });

});
