import axios from 'axios';
import type { AxiosResponse } from 'axios';

// ----------------MARKER API----------------
const BASE_URL = 'http://localhost:8080/marker';

// Interface to represent the structure of a marker
enum MarkerCategory {
  HJEM = 'HJEM',
  SYKEHUS = 'SYKEHUS',
  MØTEPUNKT = 'MØTEPUNKT',
  BRANNSTASJON = 'BRANNSTASJON',
  TILFLUKTSROM = 'TILFLUKTSROM',
  HJERTESTARTER = 'HJERTESTARTER',
  DRIVSTOFF = 'DRIVSTOFF',
  VANNSTASJON = 'VANNSTASJON',
  MATSTASJON = 'MATSTASJON',
  INFORMASJON = 'INFORMASJON',
  UTSTYRSENTRAL = 'UTSTYRSENTRAL'
}

export interface Marker {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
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

// Get location marker by household ID
export const getLocationMarkerByHousehold = async (householdId: number): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await axios.get(`${BASE_URL}/get-location/${householdId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching location marker by household');
  }
};

// Get meeting point marker by household ID
export const getMeetingPointMarkerByHousehold = async (householdId: number): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await axios.get(`${BASE_URL}/get-meeting-point/${householdId}`);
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



