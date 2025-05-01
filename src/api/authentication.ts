import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { isAxiosError } from 'axios'
import type { RegisterRequest } from '@/types/dto/RegisterRequest.ts'
import type { AuthResponse } from '@/types/dto/AuthResponse.ts'
import {errorHandler} from '@/api/errorHandler.ts'
import { jwtDecode } from 'jwt-decode'
import { ref, computed } from 'vue'
import { createWsAuthClient, deactivateWsClient } from '@/api/ws/WsAuthClient.ts'
import { getAllEvents, subscribeToEvents, updateEvent } from './apiMapEvent'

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
    initAuthWsClient()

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
    await deactivateWsClient();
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

function initAuthWsClient() {
  const token = sessionStorage.getItem('jwt')
  if (token) {
    createWsAuthClient(token)
      .then(() => {

        console.log('WebSocket client created successfully');
        subscribeToEvents()

        getAllEvents()
          .then(() => {
            console.log('Fetched all events')

            updateEvent({
              eventId: 1,
              description: 'Varsel om flom i region',
              latitude: 63.428817,
              longitude: 10.407845,
              radius: 1000,
              crisisLevel: 'HIGH',
              startTime: new Date('2025-08-01T12:00:00'),
              endTime: new Date('2025-08-01T14:00:00'),
              eventType: 'OVERSVØMMELSE',
            })
          })
        })
      .catch((error) => {
        console.error('Error creating WebSocket client:', error)
      })
  }
}

if (isAuthenticated.value) {
  initAuthWsClient()
}
