import type { AxiosResponse } from "axios";
import type { HouseholdDto } from "@/types/dto/HouseholdDto";
import { apiClient } from "./apiClient";

const BASE_URL = 'http://localhost:8080/household';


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

export async function getCurrentUserHousehold(): Promise<HouseholdDto> {
  try {
    const response: AxiosResponse<HouseholdDto> = await apiClient.get(`${BASE_URL}/current`);
    return response.data;
  } catch (error) {
    console.error('Error fetching current user household:', error);
    throw new Error('Error fetching current user household');
  }
}

export async function getHouseholdUsers(householdId: number): Promise<any> {
  try {
    const response: AxiosResponse<any> = await apiClient.get(`${BASE_URL}/users?householdId=${householdId}`);    return response.data;
  } catch (error) {

    throw new Error('Error fetching household users');
  }
}

export async function getHouseholdMembers(householdId: number): Promise<any> {
  try {
    const response: AxiosResponse<any> = await apiClient.get(`${BASE_URL}/members?householdId=${householdId}`);    return response.data;
    return response.data;
  } catch (error) {
    throw new Error('Error fetching household members');
  }
}
