import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { isAxiosError } from 'axios'
import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts'
import type { AuthResponse } from '@/types/dto/AuthResponse.ts'
import {errorHandler} from '@/api/errorHandler.ts'

export const authClient = axios.create({
  baseURL: 'http://localhost:8080/auth',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

export async function login(username: string, password: string) {
  try {
    const response: AxiosResponse<AuthResponse> = await authClient.post('/login', {
      email: username,
      password: password,
    })
    const token = response.data.accessToken ?? null
    if (token) {
      console.log('Login successful, token: ', token)
      sessionStorage.setItem('jwt', token)
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

export async function register(request: RegisterRequest) {
  try {
    const response: AxiosResponse<AuthResponse> = await authClient.post('/register', request)

    const token = response.data.accessToken ?? null
    if (token) {
      console.log('Login successful, token: ', token)
      sessionStorage.setItem('jwt', token)
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}
