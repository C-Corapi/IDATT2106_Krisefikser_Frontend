import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiClient } from '@/api/apiClient.ts';
import type { MarkerDto } from '@/types/dto/MarkerDto.ts';

// ----------------MARKER API----------------
const BASE_URL = 'http://localhost:8080/marker';
const BASE_HOUSEHOLD_URL = 'http://localhost:8080/household';


// Interface to represent the structure of a marker
export type MarkerCategory =
  | "HJEM"
  | "MØTESTED"
  | "SYKEHUS"
  | "TILFLUKSROM"
  | "BRANNSTASJON"
  | "HJERTESTARTER"
  | "DRIVSTOFF"
  | "VANNSTASJON"
  | "MATSTASJON"
  | "INFORMASJON"
  | "UTSTYRSSENTRAL";
export interface Marker {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}

export const createMarker = async (markerDto: MarkerDto): Promise<MarkerDto> => {
  try {
    console.log('Creating marker with DTO:', markerDto);
    const response: AxiosResponse<MarkerDto> = await apiClient.post(`${BASE_URL}/create-marker`, markerDto);
    console.log('Response from createMarker:', response.data);
    return response.data;
  } catch (error) {
    throw new Error('Error creating marker');
  }
}

// Get a marker by its ID
export const getMarkerById = async (id: number): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await axios.get(`${BASE_URL}/get-marker/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching marker by ID');
  }
};

// Get all markers
export const getAllMarkers = async (): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await axios.get(`${BASE_URL}/get-all`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching all markers');
  }
};

// Get markers by category
export const getMarkersByCategory = async (category: string): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await axios.get(`${BASE_URL}/get-by-category/${category}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by category');
  }
};

// Get marker by household ID
export const getMarkerByHousehold = async (): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await apiClient.get(`${BASE_HOUSEHOLD_URL}/get-location/`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching location marker by household');
  }
};

// Get meeting point marker by household ID
export const getMeetingPointMarkerByHousehold = async (householdId: number): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await axios.get(`${BASE_HOUSEHOLD_URL}/get-meeting-point/${householdId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching meeting point marker by household');
  }
};

// Get markers by emergency group ID
export const getMarkersByEmergencyGroup = async (emergencyGroupId: number): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await axios.get(`${BASE_URL}/get-emergency-group-locations/${emergencyGroupId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by emergency group');
  }
};

// Add a new marker
export const addMarker = async (markerDto: Marker): Promise<string> => {
  try {
    const response: AxiosResponse<string> = await axios.post(`${BASE_URL}/add-marker`, markerDto);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};
// ----------------END OF MARKER API----------------
