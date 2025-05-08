import { describe, test, expect, vi, beforeEach } from 'vitest';
import authService from '@/services/authService';
import * as authentication from '@/api/authentication';
import * as userService from '@/services/userService';
import * as householdLocations from '@/api/householdLocations';
import { removeJwt, removeRefreshToken } from '@/services/jwtService';

vi.mock('@/api/authentication');
vi.mock('@/services/userService');
vi.mock('@/api/householdLocations');
vi.mock('@/services/jwtService');

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('authLogin calls login and fetchCurrentUser', async () => {
    const loginSpy = vi.spyOn(authentication, 'login').mockResolvedValue({
      status: 200, data: { accessToken: 'token' },
      statusText: '',
      headers: {},
      config: {} as any,
    });
    const fetchCurrentUserSpy = vi.spyOn(userService.default, 'fetchCurrentUser').mockResolvedValue();

    await authService.authLogin('test@example.com', 'password', vi.fn());

    expect(loginSpy).toHaveBeenCalledWith('test@example.com', 'password');
    expect(fetchCurrentUserSpy).toHaveBeenCalled();
  });

  test('authLogout clears session and unsubscribes', async () => {
    const unsubscribeSpy = vi.spyOn(householdLocations, 'unsubscribeFromLocations').mockImplementation(() => {});
    const removeJwtSpy = vi.spyOn(removeJwt, 'default');
    const removeRefreshTokenSpy = vi.spyOn(removeRefreshToken, 'default');

    await authService.authLogout();

    expect(unsubscribeSpy).toHaveBeenCalled();
    expect(removeJwtSpy).toHaveBeenCalled();
    expect(removeRefreshTokenSpy).toHaveBeenCalled();
  });
});
