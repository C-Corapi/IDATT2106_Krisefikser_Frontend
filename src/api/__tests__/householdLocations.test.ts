import { describe, test, expect, vi, beforeEach } from 'vitest';
import { apiClient } from '../client/apiClient';
import * as apiHouseholdLocations from '../householdLocations';
import * as wsClient from '../client/wsClient';
import * as auth from '../authentication';
import { useUserStore } from '@/stores/userStore';
import { createPinia, setActivePinia } from 'pinia';



vi.mock('../client/wsClient', async () => {
  const actual = await vi.importActual<typeof import('../client/wsClient')>('../client/wsClient');
  return {
    ...actual,
    wsClientSubscriptions: {
      subscribeToTopic: vi.fn(),
      unsubscribeFromTopic: vi.fn(),
    },
  };
});




vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    delete: vi.fn().mockResolvedValue({ data: 'ok' }),
    get: vi.fn().mockResolvedValue({ data: 'ok' }),
    post: vi.fn().mockResolvedValue({ data: 'ok' }),
    patch: vi.fn().mockResolvedValue({ data: 'ok' }),
  },
}));

vi.mock('@stomp/stompjs', () => {
  return {
    Client: vi.fn().mockImplementation(() => {
      return {
        connected: true,
        activate: vi.fn(),
        deactivate: vi.fn().mockResolvedValue(undefined),
        subscribe: vi.fn(() => ({
          unsubscribe: vi.fn(),
        })),
        publish: vi.fn(),
        onConnect: undefined,
        onStompError: undefined,
        onWebSocketError: undefined,
      };
    }),
    IMessage: {},
    StompSubscription: {},
  };
});

describe('HouseholdLocations', () => {

  beforeEach(() => {
    vi.clearAllMocks();
    setActivePinia(createPinia());
  });

  test('Fetch locations', async () => {
    await apiHouseholdLocations.fetchLocations();

    expect(apiClient.get).toHaveBeenCalledWith('/household/get-user-locations');
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Subscribe to locations', async () => {
    const id = 1;
    const userStore = useUserStore();
    userStore.householdId = id;

    const handlerSpy = vi.fn();
    const subscribeSpy = vi.spyOn(wsClient.wsClientSubscriptions, 'subscribeToTopic')
      .mockImplementation((_topic, handler) => {
        handlerSpy.mockImplementation(handler);
      });


    await apiHouseholdLocations.subscribeToLocations()

    expect(subscribeSpy).toHaveBeenCalledWith(`/topic/locations/${id}`, expect.any(Function))
  });

  test('Unsubscribe from locations', async () => {
    const id = 1;
    const userStore = useUserStore();
    userStore.householdId = id;

    const unsubscribeSpy = vi.spyOn(wsClient.wsClientSubscriptions, 'unsubscribeFromTopic');

    await apiHouseholdLocations.unsubscribeFromLocations();

    expect(unsubscribeSpy).toHaveBeenCalledWith(`/topic/locations/${id}`);
  });

  test('Publish my location', async () => {
    const id = 1;
    const mockData = {
        email: 'example@test.no',
        latitude: 12,
        longitude: 5
    }
    const userStore = useUserStore();
    userStore.householdId = id;

    const publishMessageSpy = vi.spyOn(wsClient, 'publishMessage');

    await apiHouseholdLocations.publishMyLocation(mockData);

    expect(publishMessageSpy).toHaveBeenCalledWith(`/app/locations/${id}`, JSON.stringify(mockData));
  });
});


