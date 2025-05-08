import { describe, test, expect, vi, beforeEach } from 'vitest';
import { apiClient } from '../client/apiClient';
import * as apiMapMarker from '../mapMarker';
import type { MarkerCategory } from '@/types/Marker';


const BASE_URL = 'http://localhost:8080/marker';
const BASE_HOUSEHOLD_URL = 'http://localhost:8080/household';

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    delete: vi.fn().mockResolvedValue({ data: 'ok' }),
    get: vi.fn().mockResolvedValue({ data: 'ok' }),
    post: vi.fn().mockResolvedValue({ data: 'ok' }),
    patch: vi.fn().mockResolvedValue({ data: 'ok' }),
  },
}));

describe('Map Marker', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create marker', async () => {
    const markerDto = {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await apiMapMarker.createMarker(markerDto);

    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create-marker`, markerDto);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  test('Get marker by id', async () => {
    const id = 1;

    await apiMapMarker.getMarkerById(id);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-marker/${id}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get all markers', async () => {
    await apiMapMarker.getAllMarkers();

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-all`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get markers by category', async () => {
    const category = "HJEM";
    await apiMapMarker.getMarkersByCategory(category);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-by-category/${category}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get marker by household', async () => {
    await apiMapMarker.getMarkerByHousehold();

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_HOUSEHOLD_URL}/get-location/`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get markers by emergencygroup', async () => {
    const id = 1;
    await apiMapMarker.getMarkersByEmergencyGroup(id);

    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-emergency-group-locations/${id}`);
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Add marker', async () => {
    const marker =  {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await apiMapMarker.addMarker(marker);

    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/add-marker`, marker);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  test('Update marker', async () => {
    const marker =  {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await apiMapMarker.updateMarker(marker);

    expect(apiClient.patch).toHaveBeenCalledWith('/marker/admin/update-marker', marker);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Delete marker', async () => {
    const id = 1;
    await apiMapMarker.deleteMarker(id);

    expect(apiClient.delete).toHaveBeenCalledWith(`/marker/admin/delete-marker/${id}`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  });
});

describe('Map Marker throws', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Create marker throws', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    const markerDto = {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await expect(apiMapMarker.createMarker(markerDto)).rejects.toThrow('Error creating marker');
    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/create-marker`, markerDto);
  });

  test('Get marker by id', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    const id = 1;

    await expect(apiMapMarker.getMarkerById(id)).rejects.toThrow('Error fetching marker by ID');
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  test('Get all markers', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    await expect(apiMapMarker.getAllMarkers()).rejects.toThrow('Error fetching all markers');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-all`);
  });

  test('Get markers by category', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    const category = "HJEM";

    await expect(apiMapMarker.getMarkersByCategory(category)).rejects.toThrow('Error fetching markers by category');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-by-category/${category}`);
  });

  test('Get marker by household', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    await expect(apiMapMarker.getMarkerByHousehold()).rejects.toThrow('Error fetching location marker by household');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_HOUSEHOLD_URL}/get-location/`);
  });

  test('Get markers by emergencygroup', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);

    const id = 1;

    await expect(apiMapMarker.getMarkersByEmergencyGroup(id)).rejects.toThrow('Error fetching markers by emergency group');
    expect(apiClient.get).toHaveBeenCalledWith(`${BASE_URL}/get-emergency-group-locations/${id}`);
  });

  test('Add marker', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    const marker =  {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await expect(apiMapMarker.addMarker(marker)).rejects.toThrow('Error adding new marker');
    expect(apiClient.post).toHaveBeenCalledWith(`${BASE_URL}/add-marker`, marker);
  });

  test('Update marker', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'patch').mockRejectedValue(errorResponse);

    const marker =  {
      name: 'Hjem',
      description: 'Hjem',
      latitude: 10,
      longitude: -10,
      category: 'HJEM' as MarkerCategory
    }

    await expect(apiMapMarker.updateMarker(marker)).rejects.toThrow('Error updating marker');
    expect(apiClient.patch).toHaveBeenCalledWith('/marker/admin/update-marker', marker);
  });

  test('Delete marker', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'delete').mockRejectedValue(errorResponse);

    const id = 1;

    await expect(apiMapMarker.deleteMarker(id)).rejects.toThrow('Error deleting marker');
    expect(apiClient.delete).toHaveBeenCalledWith(`/marker/admin/delete-marker/${id}`);
  });

});
