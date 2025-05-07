import { describe, test, expect, vi, beforeEach } from 'vitest';
import { requestResetPasswordLink, resetPassword, sendEmailVerification } from '../email';
import { apiClient } from '../client/apiClient';

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    post: vi.fn().mockResolvedValue({ data: 'ok' }),
    patch: vi.fn().mockResolvedValue({ data: 'ok' }),
  },
}));

vi.mock('@stomp/stompjs', () => {
  return {
    Client: vi.fn().mockImplementation(() => {
      return {
        connected: true,
        activate: vi.fn(),
        deactivate: vi.fn().mockResolvedValue(undefined),
        subscribe: vi.fn(() => ({
          unsubscribe: vi.fn(),
        })),
        publish: vi.fn(),
        onConnect: undefined,
        onStompError: undefined,
        onWebSocketError: undefined,
      };
    }),
    IMessage: {},
    StompSubscription: {},
  };
});


describe('apiEmail', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Request reset passowrd link', async () => {
    const email = "examle@test.no";
    await requestResetPasswordLink(email);

    expect(apiClient.post).toHaveBeenCalledWith('/auth/reset-password-link/' + email);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  test('Reset password', async () => {
    const mockData = {
      email: 'example@test.no',
      code: 'CODE',
      password: 'password'
    }
    await resetPassword(mockData);

    expect(apiClient.patch).toHaveBeenCalledWith('/user/reset-password', mockData);
    expect(apiClient.patch).toHaveBeenCalledTimes(1);
  });

  test('Send email verfication', async () => {
    const email = 'example@test.no';
    await sendEmailVerification(email);

    expect(apiClient.post).toHaveBeenCalledWith('/auth/send-verification/' + email);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });
});

describe('apiEmail throws', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Request reset passowrd link should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    const email = "examle@test.no";

    await expect(requestResetPasswordLink(email)).rejects.toThrow('Error sending password reset email');
    expect(apiClient.post).toHaveBeenCalledWith('/auth/reset-password-link/' + email);
  });

  test('Reset password should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'patch').mockRejectedValue(errorResponse);

    const mockData = {
      email: 'example@test.no',
      code: 'CODE',
      password: 'password'
    }

    await expect(resetPassword(mockData)).rejects.toThrow(errorResponse);
    expect(apiClient.patch).toHaveBeenCalledWith('/user/reset-password', mockData);
  });

  test('Send email verfication should throw', async () => {
    const errorResponse = new Error('400 Bad Request');
    vi.spyOn(apiClient, 'post').mockRejectedValue(errorResponse);

    const email = "examle@test.no";

    await expect(sendEmailVerification(email)).rejects.toThrow('Error sending user verification email: ' + errorResponse);
    expect(apiClient.post).toHaveBeenCalledWith('/auth/send-verification/' + email);
  });

});
