import { describe, vi, expect, test, beforeEach } from 'vitest';
import { setUserDecisionForLocationSharing,
   getCurrentCoordinates, getFallbackLocationFromIP } from '../geolocation';
import { setLocationSharing } from '../user';

vi.mock('../user', () => ({
  setLocationSharing: vi.fn(),
}));

vi.mock('../authentication', () => ({
  isAuthenticated: true,
}));

const mockGetCurrentPosition = vi.fn();

Object.defineProperty(global.navigator, 'geolocation', {
  value: {
    getCurrentPosition: mockGetCurrentPosition,
  },
  writable: true,
});

Object.defineProperty(global.navigator, 'permissions', {
  value: {
    query: vi.fn(),
  },
  writable: false,
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(global.navigator.geolocation, 'getCurrentPosition').mockImplementation(
    (success: any, error: any) => {}
  );
});

describe('Geolocation', () => {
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

    await setUserDecisionForLocationSharing();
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

    const coordinates = await getCurrentCoordinates();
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

    const coordinates = await getCurrentCoordinates();
    expect(coordinates).toEqual(fallbackCoordinates);
  });

  test('getFallbackLocationFromIP should return coordinates from IP API', async () => {
    const mockIPApiResponse = { latitude: 10, longitude: 20 };

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      json: () => Promise.resolve(mockIPApiResponse),
    } as any);

    const coordinates = await getFallbackLocationFromIP();
    expect(coordinates).toEqual([10, 20]);
  });

  test('getFallbackLocationFromIP should return null when IP geolocation fails', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Failed to fetch IP location'));

    const coordinates = await getFallbackLocationFromIP();
    expect(coordinates).toBeNull();
  });

});
