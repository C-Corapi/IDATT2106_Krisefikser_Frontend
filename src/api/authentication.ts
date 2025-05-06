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
import { getCurrentUser } from '@/api/user.ts'
import { setUserDecisionForLocationSharing } from '@/api/geolocation.ts'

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
    if (response.status === 200) {
      setToken(response.data.accessToken ?? null)
      setUserDecisionForLocationSharing()
      initUser()
    }
    return response;
  } catch (error) {
    throw error
  }
}

export async function verifyAdminCode(email: string, code: string): Promise<any> {
  try {
    const response = await authClient.post(`/admin/verify/${email}/${code}`);
    if (response.status === 200) {
      setToken(response.data.accessToken ?? null)
      setUserDecisionForLocationSharing()
      initUser()
    }
    return response;
  } catch (error) {
    throw new Error('Error sending verification email');
  }
}

export async function verifyCode(email: string, code: string): Promise<any> {
  try {
    const response = await authClient.post(`/verify/${email}/${code}`);
    if (response.status === 200) {
      setToken(response.data.accessToken ?? null)
      setUserDecisionForLocationSharing()
      initUser()
    }
    return response;
  } catch (error) {
    throw new Error('Error sending verification email');
  }
}

export async function logout() {
  try {
/*     const response: AxiosResponse<AuthResponse> = await authClient.post('/logout')
 */
    removeWsSubscriptions();
    removeToken();
    removeEmail();
    removeHouseholdId();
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
    setUserDecisionForLocationSharing()
    initUser()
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
}

export const isAuthenticated = computed(() => isTokenValid());

export const isAdmin = computed(() => {
  if (token.value) {
    const decodedToken = jwtDecode(token.value) as { role: string }
    return decodedToken.role === 'ADMIN'
  }
});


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

const setEmail = (email: string) => {
  if (email) {
    console.log('Email updated successfully: ', email);
    sessionStorage.setItem('email', email);
  }
}

const removeEmail = () => {
  sessionStorage.removeItem('email')
}

export const getEmail = () => {
  return sessionStorage.getItem('email')
}

export const setHouseholdId = (householdId: number) => {
  sessionStorage.setItem("householdId", householdId.toString());
}

export const removeHouseholdId = () => {
  sessionStorage.removeItem('householdId')
}

export const getHouseholdId = () => {
  return sessionStorage.getItem('householdId')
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

function initUser() {
  getCurrentUser().then((user) => {
    setEmail(user.email)
    setHouseholdId(user.householdId)
    addWsSubscriptions()
  })
}

createWsClient().then(() => {
  if (isAuthenticated.value) {
    setUserDecisionForLocationSharing()
    initUser()
  }
})
