import type { AxiosResponse } from 'axios'
import { isAxiosError } from 'axios'
import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts'
import type { AuthResponse } from '@/types/dto/AuthResponse.ts'
import {errorHandler} from '@/api/errorHandler.ts'

import { createWsClient } from '@/api/client/wsClient'
import { authClient } from '@/api/client/authClient.ts'
import { setUserDecisionForLocationSharing } from '@/api/geolocation.ts'
import { isAuthenticated, setJwt } from '@/services/jwtService'
import userService from '@/services/userService.ts'

export async function login(email: string, password: string) {
  try {
    const response: AxiosResponse<AuthResponse> = await authClient.post('/login', {
      email: email,
      password: password,
    })
    return response;
  } catch (error) {
    throw error
  }
}

export async function verifyAdminCode(email: string, code: string): Promise<any> {
  try {
    const response = await authClient.post(`/admin/verify/${email}/${code}`);
    return response;
  } catch (error) {
    throw new Error('Error sending verification email');
  }
}

export async function verifyCode(email: string, code: string): Promise<any> {
  try {
    const response = await authClient.post(`/verify/${email}/${code}`);
    if (response.status === 200) {
      setJwt(response.data.accessToken ?? null)
      await userService.fetchCurrentUser();
    }
    return response;
  } catch (error) {
    throw new Error('Error sending verification email');
  }
}

export async function register(request: RegisterRequest) {
  try {
    const response: AxiosResponse<AuthResponse> = await authClient.post('/register', request)
    if (response.status === 200) {
      setJwt(response.data.accessToken ?? null)
      await userService.fetchCurrentUser();
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

createWsClient().then(() => {
  if (isAuthenticated.value) {
    setUserDecisionForLocationSharing()
    userService.fetchCurrentUser()
  }
})
