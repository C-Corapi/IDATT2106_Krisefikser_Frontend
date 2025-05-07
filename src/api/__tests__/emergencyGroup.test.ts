import { describe, test, expect, vi, beforeEach } from 'vitest';
import { createGroup, joinEmergencyGroup, getCurrentGroups,
   getAllHouseholdsInGroup, fetchGroup } from '../emergencyGroup';
import { apiClient } from '../client/apiClient';

const BASE_URL = '/emergency-group';

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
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

describe('apiEmergencyGroup', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create Group', async () => {
      const name = 'My group';
      await createGroup(name);

      expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create/${name}`);
      expect(apiClient.post).toHaveBeenCalledTimes(1);
    });


  test('Join Emergency Group', async () => {
    const code = 'Code'
    await joinEmergencyGroup(code);

    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/join/${code}`);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Get Current Groups', async () => {
    await getCurrentGroups();

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/current`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get All Households in Group', async () => {
    const groupId = 1;
    await getAllHouseholdsInGroup(groupId);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/household/${groupId}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Fetch group', async () => {
    const groupId = 1;
    await fetchGroup(groupId);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/${groupId}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });
});

describe('apiEmergencyGroup shoul throw', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create Group should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    const name = 'My group';

    await expect(createGroup(name)).rejects.toThrow('Error creating group');
    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create/${name}`);
  });


  test('Join Emergency Group should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'patch').mockRejectedValue(errorResponse);

    const code = 'Code'

    await expect(joinEmergencyGroup(code)).rejects.toThrow('Error joining household');
    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/join/${code}`);
  });

  test('Get Current Groups should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    await expect(getCurrentGroups()).rejects.toThrow('Error fetching all groups');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/current`);
  });

  test('Get All Households in Group should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    const groupId = 1;

    await expect(getAllHouseholdsInGroup(groupId)).rejects.toThrow('Error fetching all households in group');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/household/${groupId}`);
  });

  test('Fetch grou should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);


    const groupId = 1;

    await expect(fetchGroup(groupId)).rejects.toThrow('Error fetching group');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/${groupId}`);
  });
});
