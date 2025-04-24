import type { AxiosError } from 'axios'

export function errorHandler(error: AxiosError) {
    if (error.response) {
      if (error.response.status === 400) {
        throw new Error('Invalid input')
      } else if (error.response.status === 500) {
        throw new Error('Server error')
      } else if (error.response.status === 403) {
        throw new Error('Forbidden')
      } else if (error.response.status === 401) {
        throw new Error('Unauthorized')
      }
    }
    if (error.request) {
      throw new Error('No response')
    } else {
      throw new Error('Error: ' + error.message)
    }
}
