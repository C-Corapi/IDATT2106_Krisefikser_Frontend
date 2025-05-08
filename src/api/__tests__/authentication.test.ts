import { describe, test, expect, vi, beforeEach } from 'vitest';
import * as apiAuthentication from '../authentication';
import * as apiGeolocation from '../geolocation';
import * as apiUser from '../user';
import * as wsClient from '../client/wsClient';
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

describe('Authentication', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test.todo('Login', async () => {
    const username = 'Ola';
    const password = 'Password';

    vi.spyOn(authClient, 'post').mockResolvedValue({
      status: 200,
      data: {
        accessToken: 'mock-token'
      }
    });

    vi.spyOn(apiAuthentication, 'initUser').mockImplementation(() => {});
    vi.spyOn(apiGeolocation, 'setUserDecisionForLocationSharing').mockImplementation(() => {});

    await apiAuthentication.login(username, password);

    expect(authClient.post).toHaveBeenCalledWith('/login', {
      email: username,
      password: password,
    });
    expect(authClient.post).toHaveBeenCalledTimes(1);
  });

  test.todo('Verify Admin Code', async () => {
    const username = 'Ola';
    const code = 'CODE';

    vi.spyOn(authClient, 'post').mockResolvedValue({
      status: 200,
      data: {
        accessToken: 'mock-token'
      }
    });

    vi.spyOn(apiAuthentication, 'initUser').mockImplementation(() => {});
    vi.spyOn(apiGeolocation, 'setUserDecisionForLocationSharing').mockImplementation(() => {});

    await apiAuthentication.verifyAdminCode(username, code)

    expect(authClient.post).toHaveBeenCalledWith(`/admin/verify/${username}/${code}`);
    expect(authClient.post).toHaveBeenCalledTimes(1);
  });

  test.todo('Verify Code', async () => {
    const username = 'Ola';
    const code = 'CODE';

    vi.spyOn(authClient, 'post').mockResolvedValue({
      status: 200,
      data: {
        accessToken: 'mock-token'
      }
    });

    vi.spyOn(apiAuthentication, 'initUser').mockImplementation(() => {});
    vi.spyOn(apiGeolocation, 'setUserDecisionForLocationSharing').mockImplementation(() => {});

    await apiAuthentication.verifyCode(username, code)

    expect(authClient.post).toHaveBeenCalledWith(`/verify/${username}/${code}`);
    expect(authClient.post).toHaveBeenCalledTimes(1);
  });

});



