import axios from 'axios';
import type { AxiosResponse } from 'axios';
import { apiClient } from '@/api/client/apiClient';

import type { Marker } from '@/types/Marker.ts';
import type { MarkerDto } from '@/types/dto/MarkerDto';

const BASE_URL = 'http://localhost:8080/marker';
const BASE_HOUSEHOLD_URL = 'http://localhost:8080/household';

// WORKS WITH PUBLIC MARKERS
export const createMarker = async (markerDto: MarkerDto): Promise<Marker> => {
  try {
    console.log('Creating marker with DTO:', markerDto);
    const response: AxiosResponse<Marker> = await apiClient.post(`${BASE_URL}/create-marker`, markerDto);
    console.log('Response from createMarker:', response.data);
    return response.data;
  } catch (error) {
    throw new Error('Error creating marker');
  }
}

// Get a marker by its ID
export const getMarkerById = async (id: number): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await apiClient.get(`${BASE_URL}/get-marker/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching marker by ID');
  }
};

// Get public markers
export const getAllMarkers = async (): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await apiClient.get(`${BASE_URL}/get-all`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching all markers');
  }
};

// Get markers by category
export const getMarkersByCategory = async (category: string): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await apiClient.get(`${BASE_URL}/get-by-category/${category}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by category');
  }
};

// Get homemarker (location) by household ID
export const getMarkerByHousehold = async (): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await apiClient.get(`${BASE_HOUSEHOLD_URL}/get-location/`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching location marker by household');
  }
};

// Get meeting point marker by household ID
export const getMeetingPointMarkerByHousehold = async (): Promise<Marker> => {
  try {
    const response: AxiosResponse<Marker> = await apiClient.get(`${BASE_HOUSEHOLD_URL}/get-meeting-point`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching meeting point marker by household');
  }
};

// Get markers by emergency group ID
export const getMarkersByEmergencyGroup = async (emergencyGroupId: number): Promise<Marker[]> => {
  try {
    const response: AxiosResponse<Marker[]> = await apiClient.get(`${BASE_URL}/get-emergency-group-locations/${emergencyGroupId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching markers by emergency group');
  }
};

// Add a new marker
export const addMarker = async (markerDto: Marker): Promise<string> => {
  try {
    const response: AxiosResponse<string> = await apiClient.post(`${BASE_URL}/add-marker`, markerDto);
    return response.data;
  } catch (error) {
    throw new Error('Error adding new marker');
  }
};

// Update an existing marker
export const updateMarker = async (markerDto: Marker): Promise<string> => {
  try {
    const response: AxiosResponse<string> = await apiClient.patch(
      '/marker/admin/update-marker',
      markerDto,
    )
    return response.data
  } catch (error) {
    console.error('Update marker failed:', error)
    throw new Error('Error updating marker')
  }
};

// Delete a marker
export const deleteMarker = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/marker/admin/delete-marker/${id}`);
  } catch (error) {
    console.error(`Failed to delete marker with ID ${id}:`, error);
    throw new Error('Error deleting marker');
  }
};
