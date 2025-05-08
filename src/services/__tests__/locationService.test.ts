import { vi, test, beforeEach, describe, expect } from 'vitest'
import { setLocationSharing } from '../../api/user'
import locationService from '../locationService'

vi.mock('@/api/user', () => ({
  setLocationSharing: vi.fn(),
}));

Object.defineProperty(global.navigator, 'geolocation', {
  value: {
    getCurrentPosition: vi.fn(),
  },
  writable: true,
});


describe('locationService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  test('setUserDecisionForLocationSharing should call setLocationSharing with true when user allows location access', async () => {
    const mockPosition = {
      coords: {
        latitude: 10,
        longitude: 20,
      },
    };

    vi.spyOn(global.navigator.geolocation, 'getCurrentPosition').mockImplementationOnce(
      (success: any) => success(mockPosition)
    );

    await locationService.setUserDecisionForLocationSharing();
    expect(setLocationSharing).toHaveBeenCalledWith(true);
  });
  test('getCurrentCoordinates should return coordinates when geolocation is successful', async () => {
    const mockPosition = {
      coords: {
        latitude: 10,
        longitude: 20,
      },
    };

    // Simulate geolocation success
    vi.spyOn(global.navigator.geolocation, 'getCurrentPosition').mockImplementationOnce(
      (success: any) => success(mockPosition)
    );

    const coordinates = await locationService.getCurrentCoordinates();
    expect(coordinates).toEqual([10, 20]);
  });
  test('getCurrentCoordinates should fallback to IP geolocation on error', async () => {
    const mockError = { code: 1, message: 'Permission denied' };

    // Simulate geolocation error
    vi.spyOn(global.navigator.geolocation, 'getCurrentPosition').mockImplementationOnce(
      (success: any, error: any) => error(mockError)
    );

    const fallbackCoordinates = [30, 40];

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      json: () => Promise.resolve({ latitude: 30, longitude: 40 }),
    } as any);

    const coordinates = await locationService.getCurrentCoordinates();
    expect(coordinates).toEqual(fallbackCoordinates);
  });
  test('getFallbackLocationFromIP should return coordinates from IP API', async () => {
    const mockIPApiResponse = { latitude: 10, longitude: 20 };

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      json: () => Promise.resolve(mockIPApiResponse),
    } as any);

    const coordinates = await locationService.getFallbackLocationFromIP();
    expect(coordinates).toEqual([10, 20]);
  });
  test('getFallbackLocationFromIP should return null when IP geolocation fails', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Failed to fetch IP location'));

    const coordinates = await locationService.getFallbackLocationFromIP();
    expect(coordinates).toBeNull();
  });
});

