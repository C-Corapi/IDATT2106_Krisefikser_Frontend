import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { MarkerDto } from '@/types/dto/MarkerDto.ts'; // Adjust the import path as necessary
// USE THIS apiClient.post() for protected endpoints import { apiClient } from '@/api/apiClient.ts';

// ----------------MARKER API----------------
const BASE_URL = 'http://localhost:8080/marker';

// Interface to represent the structure of a marker

export const createMarker = async (address: string): Promise<MarkerDto> => {
  try {
    const response: AxiosResponse<MarkerDto> = await axios.post(`${BASE_URL}/create-marker`, { address });
    return response.data;
  } catch (error) {
    throw new Error('Error creating marker');
  }

}

// Get a marker by its ID
export const getMarkerById = async (id: number): Promise<MarkerDto> => {
  try {
    const response: AxiosResponse<MarkerDto> = await axios.get(`${BASE_URL}/get-marker/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching marker by ID');
  }
};

// Get all markers
export const getAllMarkers = async (): Promise<MarkerDto[]> => {
  try {
    const response: AxiosResponse<MarkerDto[]> = await axios.get(`${BASE_URL}/get-all`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching all markers');
  }
};

// Get markers by category
export const getMarkersByCategory = async (category: string): Promise<MarkerDto[]> => {
  try {
    const response: AxiosResponse<MarkerDto[]> = await axios.get(`${BASE_URL}/get-by-category/${category}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by category');
  }
};

// Get location marker by household ID
export const getLocationMarkerByHousehold = async (householdId: number): Promise<MarkerDto> => {
  try {
    const response: AxiosResponse<MarkerDto> = await axios.get(`${BASE_URL}/get-location/${householdId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching location marker by household');
  }
};

// Get meeting point marker by household ID
export const getMeetingPointMarkerByHousehold = async (householdId: number): Promise<MarkerDto> => {
  try {
    const response: AxiosResponse<MarkerDto> = await axios.get(`${BASE_URL}/get-meeting-point/${householdId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching meeting point marker by household');
  }
};

// Get markers by emergency group ID
export const getMarkersByEmergencyGroup = async (emergencyGroupId: number): Promise<MarkerDto[]> => {
  try {
    const response: AxiosResponse<MarkerDto[]> = await axios.get(`${BASE_URL}/get-emergency-group-locations/${emergencyGroupId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by emergency group');
  }
};

// Add a new marker
export const addMarker = async (markerDto: MarkerDto): Promise<string> => {
  try {
    const response: AxiosResponse<string> = await axios.post(`${BASE_URL}/add-marker`, markerDto);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};
// ----------------END OF MARKER API----------------
