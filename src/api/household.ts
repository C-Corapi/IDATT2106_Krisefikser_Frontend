import type { Axios, AxiosResponse } from "axios";
import type { HouseholdDto } from "@/types/dto/HouseholdDto";
import { apiClient } from "./client/apiClient";
import type { MemberDto } from "@/types/dto/MemberDto";
import type { UserDTO } from "@/types/dto/UserDTO";
import { getCurrentUser } from "./user";
import { unsubscribeFromLocations } from '@/api/householdLocations'
import { useUserStore } from "@/stores/userStore";
import userService from "@/services/userService";

const BASE_URL = '/household';


export async function createHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    console.log('Creating household with DTO:', householdDto);
    const response: AxiosResponse<string> = await apiClient.post(`${BASE_URL}/create`, householdDto);
    console.log('Response from createHousehold:', response.data);
    await userService.fetchCurrentUser();
    return response.data;
  } catch (error) {
    console.error('Error creating household:', error);
    throw new Error('Error creating household');
  }
};

export async function joinHousehold(inviteCode: string): Promise<string> {
  try {
    console.log('Joining household with invite code:', inviteCode);
    const response: AxiosResponse<string> = await apiClient.patch(
      `${BASE_URL}/join`,
      inviteCode,
      {
        headers: {
          'Content-Type': 'text/plain', // Override Content-Type for this request
        },
      },
    );
    await userService.fetchCurrentUser();
    return response.data;
  } catch (error) {
    console.error('Error joining household:', error);
    throw new Error('Error joining household');
  }
};

export async function updateHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    console.log('Updating household with ID:', householdDto.id, 'and DTO:', householdDto);
    const response: AxiosResponse<string> = await apiClient.patch(
      `${BASE_URL}/update`,
      householdDto,
    );
    console.log('Response from updateHousehold:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating household:', error);
    throw new Error('Error updating household');
  }
}

export async function deleteHousehold(householdId: number): Promise<string> {
  try {
    console.log('Deleting household with ID:', householdId);
    const response: AxiosResponse<string> = await apiClient.delete(`${BASE_URL}/delete/${householdId}`);
    await userService.fetchCurrentUser();
    return response.data;
  } catch (error) {
    console.error('Error deleting household:', error);
    throw new Error('Error deleting household');
  }
}

export async function leaveHousehold(): Promise<string> {
  try {
    const response: AxiosResponse<string> = await apiClient.delete(`${BASE_URL}/leave`);
    unsubscribeFromLocations();
    const userStore = useUserStore();
    const userDetails = userStore.getUser();
    userDetails.householdId = undefined;
    console.log('UserDto updated:', userDetails);
    console.log('Updated user household ID:', userStore.householdId);
    await userService.updateUserDetails(userDetails);
    await userService.fetchCurrentUser();
    return response.data;
  } catch (error) {
    console.error('Error leaving household:', error);
    throw new Error('Error leaving household');
  }
}

export async function getCurrentUserHousehold(): Promise<AxiosResponse<HouseholdDto>> {
  try {

    const response: AxiosResponse<HouseholdDto> = await apiClient.get(`${BASE_URL}/current`);
    return response;
  } catch (error) {
    console.error('Error fetching current user household:', error);
    throw error;
  }
}

export async function getHouseholdUsers(householdId: number): Promise<UserDTO[]> {
  try {
    const response: AxiosResponse<UserDTO[]> = await apiClient.get(`${BASE_URL}/users?householdId=${householdId}`);
      return response.data;
  } catch (error) {

    throw new Error('Error fetching household users');
  }
}

export async function getHouseholdMembers(householdId: number): Promise<Array<MemberDto>> {
  try {
    const response: AxiosResponse<Array<MemberDto>> = await apiClient.get(`${BASE_URL}/members?householdId=${householdId}`);
        return response.data;
  } catch (error) {
    throw new Error('Error fetching household members');
  }
}

export async function addMember(memberDto: MemberDto): Promise<MemberDto> {
  try {
    const response: AxiosResponse<MemberDto> = await apiClient.post(`${BASE_URL}/member`, memberDto);
    return response.data;
  } catch (error) {
    console.error('Error adding member to household:', error);
    throw new Error('Error adding member to household');
  }
}

export async function updateMember(memberDto: MemberDto): Promise<MemberDto> {
  try {
    const response: AxiosResponse<MemberDto> = await apiClient.patch(`${BASE_URL}/member`, memberDto);
    return response.data;
  } catch (error) {
    console.error('Error adding member to household:', error);
    throw new Error('Error adding member to household');
  }
}

export async function removeHouseholdMember(memberId: number): Promise<string> {
  try {
    const response: AxiosResponse<string> = await apiClient.delete(`${BASE_URL}/member/${memberId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing member from household:', error);
    throw new Error('Error removing member from household');
  }
}

export async function removeHouseholdUser(userId: number): Promise<string> {
  try {
    console.log('Removing user with ID:', userId);
    const response: AxiosResponse<string> = await apiClient.delete(`${BASE_URL}/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing user from household:', error);
    throw new Error('Error removing user from household');
  }
}

export async function hasHousehold(): Promise<boolean> {
  try {
    const user = await getCurrentUser()
    console.log('Current user:', user);
    if (user.householdId !== -1) {
      return true; // Return true if household exists, false otherwis
    } else {
      console.log('No household found for the current user');
      return false; // Return false if no household is found
    }
  } catch (error) {
    console.error('Error checking if user has a household:', error);
    throw new Error('Error checking if user has a household');
  }
}


export async function isHouseholdOwner(): Promise<boolean> {
  try {
    const response: AxiosResponse<HouseholdDto> = await getCurrentUserHousehold();
    const userStore = useUserStore();
    if(response.data.adminId === userStore.id) {
      console.log('User is the owner of the household');
      return true; // Return true if the user is the owner
    }
    else {
      console.log('User is not the owner of the household');
      return false; // Return false if the user is not the owner
    }
  }
  catch (error) {
    console.error('Error checking if user is household owner:', error);
    throw new Error('Error checking if user is household owner');
  }

}

export async function setHouseholdOwner(userId: number): Promise<string> {
  try {
    console.log('Setting household owner with user ID:', userId);
    const response: AxiosResponse<string> = await apiClient.patch(`${BASE_URL}/change-owner/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error setting household owner:', error);
    throw new Error('Error setting household owner');
  }
}
