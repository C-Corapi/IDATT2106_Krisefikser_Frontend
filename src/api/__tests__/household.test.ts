import { describe, test, expect, vi, beforeEach } from 'vitest';
import type { AxiosResponse } from 'axios';
import { apiClient } from '../client/apiClient';
import { type MarkerCategory } from "../../types/Marker";
import * as householdLocations from '../householdLocations'
import * as auth from '../authentication'
import * as userModule from '../user';
import * as apiHousehold from '../household';

const BASE_URL = '/household';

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

describe('apiHousehold', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create Household', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    await apiHousehold.createHousehold(householdDto);

    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create`, householdDto);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  test('Join Household', async () => {
    const code = 'CODE';

    await apiHousehold.joinHousehold(code);

    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/join`, code,
      {
        headers: {
          'Content-Type': 'text/plain',
        },
      },
    );
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Update Household', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    await apiHousehold.updateHousehold(householdDto);

    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/update`, householdDto);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Delete Household', async () => {
    const id = 1;

    await apiHousehold.deleteHousehold(id);

    expect(apiClient.delete).toHaveBeenCalledWith(`${BASE_URL}/delete/${id}`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });

  test('Leave Household', async () => {
    const unsubscribeFromLocationsSpy = vi.spyOn(householdLocations, 'unsubscribeFromLocations').mockImplementation(() => {});
    const removeHouseholdIdSpy = vi.spyOn(auth, 'removeHouseholdId').mockImplementation(() => {});

    await apiHousehold.leaveHousehold();

    expect(apiClient.delete).toHaveBeenCalledWith(`${BASE_URL}/leave`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);

    expect(unsubscribeFromLocationsSpy).toHaveBeenCalledTimes(1);
    expect(removeHouseholdIdSpy).toHaveBeenCalledTimes(1);
  });

  test('Get Current User Household', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    const apiClientGetSpy = vi.spyOn(apiClient, 'get')
      .mockResolvedValue({
        data: householdDto,
      } as AxiosResponse);

    const setHouseholdIdSpy = vi.spyOn(auth, 'setHouseholdId').mockImplementation(() => {});

    await apiHousehold.getCurrentUserHousehold();

    expect(apiClientGetSpy).toHaveBeenCalledWith(`${BASE_URL}/current`);
    expect(apiClientGetSpy).toHaveBeenCalledTimes(1);
    expect(setHouseholdIdSpy).toHaveBeenCalledWith(1);
    expect(setHouseholdIdSpy).toHaveBeenCalledTimes(1);
  });


  test('Get Household Users', async () => {
    const id = 1;
    await apiHousehold.getHouseholdUsers(id);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/users?householdId=${id}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get Household Members', async () => {
    const id = 1;
    await apiHousehold.getHouseholdMembers(id);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/members?householdId=${id}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Add Member', async () => {
    const memberDto = {
      id: 1,
      firstName: 'Baby',
      lastName: 'Blue',
      memberType: 'BABY',
    };

    await apiHousehold.addMember(memberDto);

    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/member`, memberDto);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  test('Update Member', async () => {
    const memberDto = {
      id: 1,
      firstName: 'Baby',
      lastName: 'Blue',
      memberType: 'BABY',
    };

    await apiHousehold.updateMember(memberDto);

    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/member`, memberDto);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Remove Household Member', async () => {
    const id = 1;

    await apiHousehold.removeHouseholdMember(id)

    expect(apiClient.delete).toHaveBeenCalledWith(`${BASE_URL}/member/${id}`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });


  test('Remove Household User', async () => {
    const id = 1;

    await apiHousehold.removeHouseholdUser(id)

    expect(apiClient.delete).toHaveBeenCalledWith(`${BASE_URL}/user/${id}`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });


  test('Has Household', async () => {

    const mockUser =  {
      id: 1,
      email: 'example@test.no',
      firstName: 'Ola',
      lastName: 'Normann',
      latitude: 10,
      longitude: -10,
      role: 'user',
      householdId: 1,
      locationSharingEnabled: false,
    }
    const spy = vi.spyOn(userModule, 'getCurrentUser').mockResolvedValue(mockUser);

    const result = await apiHousehold.hasHousehold();

    expect(spy).toHaveBeenCalledTimes(1);

    expect(result).toBe(true);
  });

  test('Is Household Owner', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    vi.spyOn(apiHousehold, 'getCurrentUserHousehold')
    .mockImplementation((): Promise<AxiosResponse> => {
      return Promise.resolve({
        data: householdDto,
      } as AxiosResponse);
    });

    vi.spyOn(auth, 'getUserId').mockReturnValue(1);

    const result = await apiHousehold.isHouseholdOwner();

    expect(result).toBe(true);
  });

  test('Set Household Owner', async () => {
    const id = 1;

    await apiHousehold.setHouseholdOwner(id);

    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/change-owner/${id}`);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });
});


describe('apiHousehold throws', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create household should throw', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);


    await expect(apiHousehold.createHousehold(householdDto)).rejects.toThrow('Error creating household');
    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create`, householdDto);
  });

  test('Join Household should throw', async () => {
    const code = 'CODE';

    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'patch').mockRejectedValue(errorResponse);

    await expect(apiHousehold.joinHousehold(code)).rejects.toThrow('Error joining household');
    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/join`, code,
      {
        headers: {
          'Content-Type': 'text/plain',
        },
      },
    );
  });

  test('Update Household should throw', async () => {
    const markerDto = {
      name: 'Home',
      description: 'My home',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory,
    }

    const householdDto = {
      id: 1,
      adminId: 1,
      name: 'Ola Normann',
      inviteCode: 'CODE',
      meetingPoint: markerDto,
      location: markerDto,
    }

    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    await expect(apiHousehold.updateHousehold(householdDto)).rejects.toThrow('Error updating household');
    expect(apiClient.patch).toHaveBeenCalledWith(`${BASE_URL}/update`, householdDto);

  });







});
