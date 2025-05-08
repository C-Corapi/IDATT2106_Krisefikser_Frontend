import { describe, test, expect, vi, beforeEach } from 'vitest';
import { requestResetPasswordLink, resetPassword, sendEmailVerification } from '../email';
import { authClient } from '../client/authClient';

vi.mock('../client/authClient', () => ({
  authClient: {
    ...vi.importActual('../client/authClient'),
    delete: vi.fn().mockResolvedValue({ data: 'ok' }),
    get: vi.fn().mockResolvedValue({ data: 'ok' }),
    post: vi.fn().mockResolvedValue({ data: 'ok' }),
    patch: vi.fn().mockResolvedValue({ data: 'ok' }),
  },
}));

describe('apiEmail', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Request reset passowrd link', async () => {
    const email = "examle@test.no";
    await requestResetPasswordLink(email);

    expect(authClient.post).toHaveBeenCalledWith('/reset-password-link/' + email);
    expect(authClient.post).toHaveBeenCalledTimes(1);
  });

  test('Reset password', async () => {
    const mockData = {
      email: 'example@test.no',
      code: 'CODE',
      password: 'password'
    }
    await resetPassword(mockData);

    expect(authClient.patch).toHaveBeenCalledWith('/user/reset-password', mockData);
    expect(authClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Send email verfication', async () => {
    const email = 'example@test.no';
    await sendEmailVerification(email);

    expect(authClient.post).toHaveBeenCalledWith('/send-verification/' + email);
    expect(authClient.post).toHaveBeenCalledTimes(1);
  });
});

describe('apiEmail throws', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Request reset passowrd link should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(authClient, 'post').mockRejectedValue(errorResponse);

    const email = "examle@test.no";

    await expect(requestResetPasswordLink(email)).rejects.toThrow('Error sending password reset email');
    expect(authClient.post).toHaveBeenCalledWith('/reset-password-link/' + email);
  });

  test('Reset password should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(authClient, 'patch').mockRejectedValue(errorResponse);

    const mockData = {
      email: 'example@test.no',
      code: 'CODE',
      password: 'password'
    }

    await expect(resetPassword(mockData)).rejects.toThrow(errorResponse);
    expect(authClient.patch).toHaveBeenCalledWith('/user/reset-password', mockData);
  });

  test('Send email verfication should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(authClient, 'post').mockRejectedValue(errorResponse);

    const email = "examle@test.no";

    await expect(sendEmailVerification(email)).rejects.toThrow('Error sending user verification email: ' + errorResponse);
    expect(authClient.post).toHaveBeenCalledWith('/send-verification/' + email);
  });

});
