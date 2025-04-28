import type { AxiosResponse } from "axios";
import type { HouseholdDto } from "@/types/dto/HouseholdDto.ts";
import { apiClient } from "./apiClient";

const BASE_URL = 'http://localhost:8080/household';


export async function createHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    console.log('Creating household with DTO:', householdDto);
    const response: AxiosResponse<string> = await apiClient.post(`${BASE_URL}/create`, householdDto);
    console.log('Response from createHousehold:', response.data);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};

export async function joinHousehold(inviteCode: string): Promise<string> {
  try {
    const response: AxiosResponse<string> = await apiClient.post('/invite-request', inviteCode);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};
