import type { Axios, AxiosResponse } from "axios";
import type { HouseholdDto } from "@/types/dto/HouseholdDto";
import { apiClient } from "./apiClient";
import type { MemberExpression } from "typescript";
import type { MemberDto } from "@/types/dto/MemberDto";

const BASE_URL = '/household';


export async function createHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    console.log('Creating household with DTO:', householdDto);
    const response: AxiosResponse<string> = await apiClient.post(`${BASE_URL}/create`, householdDto);
    console.log('Response from createHousehold:', response.data);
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
    return response.data;
  } catch (error) {
    console.error('Error joining household:', error);
    throw new Error('Error joining household');
  }
};

export async function updateHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    console.log('Updating household with ID:', householdDto.id, 'and DTO:', householdDto);
    const response: AxiosResponse<string> = await apiClient.put(
      `${BASE_URL}/update/${householdDto.id}`,
      householdDto,
    );
    console.log('Response from updateHousehold:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating household:', error);
    throw new Error('Error updating household');
  }
}

export async function leaveHousehold(householdId: number): Promise<string> {
  try {
    const response: AxiosResponse<string> = await apiClient.delete(`${BASE_URL}/leave/${householdId}`);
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
    throw new Error('Error fetching current user household');
  }
}

export async function getHouseholdUsers(householdId: number): Promise<any> {
  try {
    const response: AxiosResponse<any> = await apiClient.get(`${BASE_URL}/users?householdId=${householdId}`);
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

export async function hasHousehold(): Promise<boolean> {
  try {
    const response = await getCurrentUserHousehold();
    if (response.status === 200) {
      const household: HouseholdDto = response.data;
      console.log('Current user household:', household);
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
