import { describe, test, expect, beforeEach, vi } from 'vitest';
import {
  setJwt,
  getJwt,
  isTokenExpired,
  isTokenValid,
  isAuthenticated,
  getUserId,
  isAdmin,
  removeJwt,
  removeRefreshToken,
} from '@/services/jwtService';

vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn((token: string) => {
    if (token === 'valid-token') {
      return { exp: Math.floor(Date.now() / 1000) + 3600, sub: '123', role: 'ADMIN' };
    } else if (token === 'expired-token') {
      return { exp: Math.floor(Date.now() / 1000) - 3600, sub: '123', role: 'USER' };
    }
    throw new Error('Invalid token');
  }),
}));

describe('jwtService', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.clearAllMocks();
  });

  test('setJwt stores token in sessionStorage', () => {
    setJwt('test-token');
    expect(sessionStorage.getItem('jwt')).toBe('test-token');
  });

  test('getJwt retrieves token from sessionStorage', () => {
    sessionStorage.setItem('jwt', 'test-token');
    const token = getJwt();
    expect(token).toBe('test-token');
  });

  test('isTokenExpired returns true for expired token', () => {
    const result = isTokenExpired('expired-token');
    expect(result).toBe(true);
  });

  test('isTokenExpired returns false for valid token', () => {
    const result = isTokenExpired('valid-token');
    expect(result).toBe(false);
  });

  test('isTokenValid returns false if no token is set', () => {
    const result = isTokenValid();
    expect(result).toBe(false);
  });

  test('isTokenValid returns false for expired token', () => {
    setJwt('expired-token');
    const result = isTokenValid();
    expect(result).toBe(false);
  });

  test('isTokenValid returns true for valid token', () => {
    setJwt('valid-token');
    const result = isTokenValid();
    expect(result).toBe(true);
  });

  test('isAuthenticated reflects token validity', () => {
    setJwt('valid-token');
    expect(isAuthenticated.value).toBe(true);

    setJwt('expired-token');
    expect(isAuthenticated.value).toBe(false);

    removeJwt();
    expect(isAuthenticated.value).toBe(false);
  });

  test('getUserId retrieves user ID from token', () => {
    setJwt('valid-token');
    const userId = getUserId();
    expect(userId).toBe(123);
  });

  test('getUserId returns undefined if no token is set', () => {
    removeJwt();
    const userId = getUserId();
    expect(userId).toBeUndefined();
  });

  test('isAdmin returns true for admin role', () => {
    setJwt('valid-token');
    expect(isAdmin.value).toBe(true);
  });

  test('isAdmin returns false for non-admin role', () => {
    setJwt('expired-token');
    expect(isAdmin.value).toBe(false);
  });

  test('removeJwt clears token from sessionStorage', () => {
    setJwt('test-token');
    removeJwt();
    expect(sessionStorage.getItem('jwt')).toBeNull();
  });

  test('removeRefreshToken clears refresh token cookie', () => {
    document.cookie = 'refreshToken=some-token; path=/auth;';
    removeRefreshToken();
    expect(document.cookie).not.toContain('refreshToken');
  });
});
