import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { isAxiosError } from 'axios'
import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts'
import type { AuthResponse } from '@/types/dto/AuthResponse.ts'
import {errorHandler} from '@/api/errorHandler.ts'
import { jwtDecode } from 'jwt-decode'
import { ref, computed } from 'vue'
import {
  fetchLocations,
  subscribeToLocations,
  unsubscribeFromLocations
} from '@/api/apiHouseholdLocations.ts'
import { createWsClient } from '@/api/ws/wsClient.ts'

const token = ref(sessionStorage.getItem('jwt') ?? null)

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
    setToken(response.data.accessToken ?? null)
    addWsSubscriptions()

  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

export async function logout() {
  try {
/*     const response: AxiosResponse<AuthResponse> = await authClient.post('/logout')
 */
    removeToken();
    removeWsSubscriptions()
    console.log('Logout successful')
    /* return response */
  } catch (error) {
    /* if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error */
  }
}

export async function register(request: RegisterRequest) {
  try {
    const response: AxiosResponse<AuthResponse> = await authClient.post('/register', request)

    const newToken = response.data.accessToken ?? null

    setToken(newToken)
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}


export function isTokenExpired(token: string) {
  try{
    const decodedToken = jwtDecode(token) as { exp: number }
    const currentTime = Math.floor(Date.now() / 1000)
    return decodedToken.exp < currentTime
  } catch (error) {
    console.error('Error decoding token:', error)
    return true
  }
}

export function isTokenValid() {
  token.value;

  if (!token.value) {
    return false
  }

  if (isTokenExpired(token.value)) {
    console.log('Token is expired')
    return false
  }
  else {
    console.log('Token is valid')
    return true
  }
}

export const getToken = () => token.value;

export const getUserId = () => {
  if (token.value) {
    const decodedToken = jwtDecode(token.value) as { sub: number }
    return Number(decodedToken.sub)
  }
  return null
}

export const isAuthenticated = computed(() => isTokenValid());


const setToken = (newToken: string) => {
  if (newToken) {
    console.log('Token updated successfully: ', newToken);
    token.value = newToken;
    sessionStorage.setItem('jwt', newToken);
  }
}
const removeToken = () => {
  token.value = null
  sessionStorage.removeItem('jwt')
}

function addWsSubscriptions() {
  const token = sessionStorage.getItem('jwt')
  if (token) {
    subscribeToLocations()
    fetchLocations()
  }
}

function removeWsSubscriptions() {
  // Remove subscriptions that need authentication
  unsubscribeFromLocations()
}

createWsClient().then(() => {
  if (isAuthenticated.value) {
    addWsSubscriptions()
  }
})
