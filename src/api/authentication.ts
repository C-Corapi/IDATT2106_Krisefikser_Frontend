import type { AxiosResponse } from 'axios'
import { isAxiosError } from 'axios'
import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts'
import type { AuthResponse } from '@/types/dto/AuthResponse.ts'
import {errorHandler} from '@/api/errorHandler.ts'
import { authClient } from '@/api/client/authClient.ts'
import { setJwt } from '@/services/jwtService'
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
    return response;

  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

