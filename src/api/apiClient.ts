import axios from 'axios'
import { authClient } from '@/api/authentication.ts'

export const apiClient = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

// Add Authorization header to all requests
apiClient.interceptors.request.use(
  async (config) => {
    const token = sessionStorage.getItem('jwt')
    console.log('JWT Token:', token); // Debug log
    const authHeader = token ? `Bearer ${token}` : '';
    console.log('Authorization Header:', authHeader); // Log the full header
    config.headers.Authorization = authHeader;
    return config
  },
  (error) => Promise.reject(error),
)

// Handle 401 errors by re-authenticating
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        try {
          // Attempt to refresh the token
          await authClient.get('/refresh').then((response) => {
            sessionStorage.setItem('jwt', response.data.accessToken)
          })

          // Retry the request with the new token
          error.config.headers.Authorization = `Bearer ${sessionStorage.getItem('jwt')}`
          return axios(error.config)
        } catch (error) {
          sessionStorage.clear()
          return Promise.reject(error)
        }
      }
    }
    return Promise.reject(error)
  },
)
