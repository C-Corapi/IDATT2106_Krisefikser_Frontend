import { beforeEach, describe, vi, expect, test } from 'vitest'
import {
  deleteUser,
  getCurrentUser,
  setLocationSharing,
  updatePassword,
  updateUser
} from '@/api/user.ts'
import { apiClient } from '@/api/client/apiClient.ts'

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    get: vi.fn().mockResolvedValue({ data: {} }),
    put: vi.fn().mockResolvedValue({ data: {} }),
    delete: vi.fn().mockResolvedValue({ data: {} }),
  },
}));

describe('user api', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('getCurrentUser', async () => {
    await getCurrentUser();
    expect(apiClient.get).toHaveBeenCalledWith('/user/user-details/');
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });
  test('getCurrentUser throws error', async () => {
    vi.mocked(apiClient.get).mockRejectedValue(new Error('error'));
    await expect(getCurrentUser()).rejects.toThrow('Error fetching user details: Error: error');
    expect(apiClient.get).toHaveBeenCalledWith('/user/user-details/');
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });
  test('updateUser', async () => {
    const userDto = {
      email: 'email',
      firstName: 'firstName',
      lastName: 'lastName',
      latitude: 0,
      longitude: 0,
      role: 'USER',
      householdId: 1,
      locationSharingEnabled: true,
    };
    await updateUser(userDto);
    expect(apiClient.put).toHaveBeenCalledWith('/user/update-user-details', userDto);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  });
  test('updatePassword', async () => {
    const passwordDto = {
      oldPassword: 'oldPassword',
      newPassword: 'newPassword',
    };
    await updatePassword(passwordDto);
    expect(apiClient.put).toHaveBeenCalledWith('/user/update-password', passwordDto);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  })
  test('deleteUser', async () => {
    await deleteUser();
    expect(apiClient.delete).toHaveBeenCalledWith('/user/delete');
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });
  test('setLocationSharing', async () => {
    const isSharing = true;
    await setLocationSharing(isSharing);
    expect(apiClient.put).toHaveBeenCalledWith('/user/set-location-sharing', isSharing);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  });
  test('updateUser throws error', async () => {
    const userDto = {
      email: 'email',
      firstName: 'firstName',
      lastName: 'lastName',
      latitude: 0,
      longitude: 0,
      role: 'USER',
      householdId: 1,
      locationSharingEnabled: true,
    };
    vi.mocked(apiClient.put).mockRejectedValue(new Error('error'));
    await expect(updateUser(userDto)).rejects.toThrow('Error updating user details: Error: error');
    expect(apiClient.put).toHaveBeenCalledWith('/user/update-user-details', userDto);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  });
  test('updatePassword throws error', async () => {
    const passwordDto = {
      oldPassword: 'oldPassword',
      newPassword: 'newPassword',
    };
    vi.mocked(apiClient.put).mockRejectedValue(new Error('error'));
    await expect(updatePassword(passwordDto)).rejects.toThrow('Error updating password: Error: error');
    expect(apiClient.put).toHaveBeenCalledWith('/user/update-password', passwordDto);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  });
  test('deleteUser throws error', async () => {
    vi.mocked(apiClient.delete).mockRejectedValue(new Error('error'));
    await expect(deleteUser()).rejects.toThrow('Error deleting user: Error: error');
    expect(apiClient.delete).toHaveBeenCalledWith('/user/delete');
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });
  test('setLocationSharing throws error', async () => {
    const isSharing = true;
    vi.mocked(apiClient.put).mockRejectedValue(new Error('error'));
    await expect(setLocationSharing(isSharing)).rejects.toThrow('Error setting location sharing: Error: error');
    expect(apiClient.put).toHaveBeenCalledWith('/user/set-location-sharing', isSharing);
    expect(apiClient.put).toHaveBeenCalledTimes(1);
  });
});
