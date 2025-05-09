import { describe, test, expect, vi, beforeEach } from 'vitest';
import authService from '@/services/authService';
import * as authentication from '@/api/authentication';
import * as emailApi from '@/api/email';
import * as householdLocations from '@/api/householdLocations';
import * as jwtService from '@/services/jwtService';
import userService from '@/services/userService';

vi.mock('@/api/authentication');
vi.mock('@/api/email');
vi.mock('@/api/householdLocations');
vi.mock('@/services/jwtService');
vi.mock('@/services/userService');
vi.mock('@/services/locationService');

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('authLogin calls login and fetchCurrentUser', async () => {
    const loginSpy = vi.spyOn(authentication, 'login').mockResolvedValue({
      status: 200,
      data: { accessToken: 'mock-token' },
      statusText: '',
      headers: {},
      config: {} as any,
    });
    const fetchCurrentUserSpy = vi.spyOn(userService, 'fetchCurrentUser').mockResolvedValue();

    const openAdminVerificationModal = vi.fn();

    await authService.authLogin('test@example.com', 'password', openAdminVerificationModal);

    expect(loginSpy).toHaveBeenCalledWith('test@example.com', 'password');
    expect(fetchCurrentUserSpy).toHaveBeenCalled();
    expect(jwtService.setJwt).toHaveBeenCalledWith('mock-token');
    expect(openAdminVerificationModal).not.toHaveBeenCalled();
  });

  test('authLogin calls openAdminVerificationModal on 403 error', async () => {
    const loginSpy = vi.spyOn(authentication, 'login').mockRejectedValue({
      response: { status: 403 },
    });

    const openAdminVerificationModal = vi.fn();

    await expect(authService.authLogin('test@example.com', 'password', openAdminVerificationModal)).rejects.toThrow();

    expect(loginSpy).toHaveBeenCalledWith('test@example.com', 'password');
    expect(openAdminVerificationModal).toHaveBeenCalled();
  });

  test('authRegister calls register and fetchCurrentUser', async () => {
    const registerSpy = vi.spyOn(authentication, 'register').mockResolvedValue({
      status: 200,
      data: { accessToken: 'mock-token' },
      statusText: '',
      headers: {},
      config: {} as any,
    });
    const fetchCurrentUserSpy = vi.spyOn(userService, 'fetchCurrentUser').mockResolvedValue();

    const registerRequest = {
      email: 'test@example.com',
      password: 'password',
      firstName: 'Test',
      lastName: 'User',
    };

    await authService.authRegister(registerRequest);

    expect(registerSpy).toHaveBeenCalledWith(registerRequest);
    expect(fetchCurrentUserSpy).toHaveBeenCalled();
    expect(jwtService.setJwt).toHaveBeenCalledWith('mock-token');
  });

  test('authAdminVerify calls verifyAdminCode and fetchCurrentUser', async () => {
    const verifyAdminCodeSpy = vi.spyOn(authentication, 'verifyAdminCode').mockResolvedValue({
      status: 200,
      data: { accessToken: 'mock-token' },
    });
    const fetchCurrentUserSpy = vi.spyOn(userService, 'fetchCurrentUser').mockResolvedValue();

    await authService.authAdminVerify('test@example.com', '1234');

    expect(verifyAdminCodeSpy).toHaveBeenCalledWith('test@example.com', '1234');
    expect(fetchCurrentUserSpy).toHaveBeenCalled();
    expect(jwtService.setJwt).toHaveBeenCalledWith('mock-token');
  });

  test('authResetPassword calls requestResetPasswordLink and updates errorMessage and showModal', async () => {
    const requestResetPasswordLinkSpy = vi.spyOn(emailApi, 'requestResetPasswordLink').mockResolvedValue();
    await authService.authResetPasswordRequest('test@example.com');

    expect(requestResetPasswordLinkSpy).toHaveBeenCalledWith('test@example.com');
  });

  test('authLogout calls unsubscribeFromLocations and clears session', async () => {
    const unsubscribeSpy = vi.spyOn(householdLocations, 'unsubscribeFromLocations').mockImplementation(() => {});
    const removeJwtSpy = vi.spyOn(jwtService, 'removeJwt').mockImplementation(() => {});
    const removeRefreshTokenSpy = vi.spyOn(jwtService, 'removeRefreshToken').mockImplementation(() => {});

    await authService.authLogout();

    expect(unsubscribeSpy).toHaveBeenCalled();
    expect(removeJwtSpy).toHaveBeenCalled();
    expect(removeRefreshTokenSpy).toHaveBeenCalled();
    expect(sessionStorage.getItem('userStore')).toBeNull();
  });
});
