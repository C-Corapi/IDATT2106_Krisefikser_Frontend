import axios from "axios";
import type { AxiosResponse } from "axios";
import type { HouseholdDto } from "@/types/dto/HouseholdDto";

const householdClient = axios.create({
  baseURL: 'http://localhost:8080/household',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})


export async function createHousehold(householdDto: HouseholdDto): Promise<string> {
  try {
    const response: AxiosResponse<string> = await householdClient.post('/create', householdDto);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};
