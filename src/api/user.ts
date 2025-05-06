import { apiClient } from '@/api/client/apiClient'
import type { UserDTO } from '@/types/dto/UserDTO'
import type { UpdatePasswordDTO } from '@/types/dto/UpdatePasswordDTO'

// Get the current user by ID
export const getCurrentUser = async (): Promise<UserDTO> => {
  try {
    const response = await apiClient.get<UserDTO>(`/user/user-details/`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching user details: ' + error);
  }
}

//Update general details
export const updateUser = async (userDto: UserDTO): Promise<void> => {
  try {
    await apiClient.put('/user/update-user-details', userDto);
  } catch (error) {
    throw new Error('Error updating user details: ' + error);
  }
}

// Update password
export const updatePassword = async (passwordDto: UpdatePasswordDTO): Promise<void> => {
  try {
    await apiClient.put('/user/update-password', passwordDto);
  } catch (error) {
    throw new Error('Error updating password: ' + error);
  }
}

// Delete a user by ID
export const deleteUser = async (): Promise<void> => {
  try {
    await apiClient.delete(`/user/delete`);
  } catch (error) {
    throw new Error('Error deleting user: ' + error);
  }
}

export const setLocationSharing = async (isSharing: boolean): Promise<void> => {
  try {
    await apiClient.put(`/user/set-location-sharing`, isSharing);
  } catch (error) {
    throw new Error('Error setting location sharing: ' + error);
  }
}
