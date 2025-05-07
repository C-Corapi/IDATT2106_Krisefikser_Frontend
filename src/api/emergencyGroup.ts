import axios, { type AxiosResponse } from 'axios'
import { apiClient } from '@/api/client/apiClient'
import type { GroupDto } from '@/types/dto/GroupDto.ts'
import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts'

const BASE_URL = '/emergency-group';

export async function createGroup(name: string): Promise<string> {
  try {
    console.log('Creating group with name:', name);
    const response: AxiosResponse<string> = await apiClient.post(`${BASE_URL}/create/${name}`);
    console.log('Response from createGroup:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating group:', error);
    throw new Error('Error creating group');
  }
}

export async function joinEmergencyGroup(inviteCode: string): Promise<string> {
  try {
    console.log('Joining emergency group with invite code:', inviteCode);
    const response: AxiosResponse<string> = await apiClient.patch(`${BASE_URL}/join/${inviteCode}`);
    return response.data;
  } catch (error) {
    console.error('Error joining household:', error);
    if(axios.isAxiosError(error) && error.response?.data?.error === 'Household is already part of the group!') {
      throw new Error('Household is already part of the group!');
    }
    throw new Error('Error joining household');
  }
};

export async function getCurrentGroups(): Promise<GroupDto[]> {
  try {
    const response: AxiosResponse<GroupDto[]> = await apiClient.get(`${BASE_URL}/current`);
    console.log('Response from getCurrentGroups:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching all groups:', error);
    throw new Error('Error fetching all groups');
  }
};

export async function getAllHouseholdsInGroup(groupId: number): Promise<HouseholdDto[]> {
  try {
    const response: AxiosResponse<HouseholdDto[]> = await apiClient.get(`${BASE_URL}/household/${groupId}`);
    console.log('Response from getAllHouseholdsInGroup:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching all households in group:', error);
    throw new Error('Error fetching all households in group');
  }
}

export async function fetchGroup(id: number): Promise<GroupDto> {
  try {
    const response: AxiosResponse<GroupDto> = await apiClient.get(`${BASE_URL}/${id}`);
    console.log('Response from fetchGroup:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching group:', error);
    throw new Error('Error fetching group');
  }
}

export async function leaveGroup(groupId: number): Promise<string> {
  try {
    console.log('Leaving group with ID:', groupId);
    const response: AxiosResponse<string> = await apiClient.patch(`${BASE_URL}/leave/${groupId}`);
    console.log('Response from leaveGroup:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error leaving group:', error);
    throw new Error('Error leaving group');
  }
}

