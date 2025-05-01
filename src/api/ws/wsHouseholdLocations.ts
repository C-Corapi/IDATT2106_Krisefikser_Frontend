import { ref } from 'vue'
import type { UserMarker } from '@/types/UserMarker.ts'
import { apiClient } from '@/api/apiClient.ts'
import { publishMessage, wsAuthClientSubscriptions } from '@/api/ws/WsAuthClient.ts'
import type { UpdateLocationDto } from '@/types/dto/UpdateLocationDto.ts'

export const locations = ref<UserMarker[]>([])

export async function fetchLocations() {
  try {
    const response = await apiClient.get('/household/get-user-locations')
    // TODO: map from UserMarkerDto to UserMarker and add category
    locations.value = response.data
    console.log('Fetched locations:', locations.value)
  } catch (error) {
    console.error('Error fetching locations:', error)
  }
}

export function subscribeToLocations() {
  // TODO: get the householdId from sessionStorage
  wsAuthClientSubscriptions.subscribeToTopic('/topic/locations/1', (message) => {
    console.log(message)
    const newLocation: UpdateLocationDto = JSON.parse(message.body)
    const existingLocation = locations.value.find((location) => location.email === newLocation.email)
    if (existingLocation) {
      existingLocation.latitude = newLocation.latitude
      existingLocation.longitude = newLocation.longitude
    } else {
      console.log('User not found in locations:', newLocation)
    }
  }, {'Authorization': sessionStorage.getItem('jwt') ?? ''})
}

export function unsubscribeFromLocations() {
  // TODO: get the householdId from sessionStorage
  wsAuthClientSubscriptions.unsubscribeFromTopic('/topic/locations/1')
}

export function sendMyLocation(location: UpdateLocationDto) {
  // TODO: get the householdId from sessionStorage
  // call when location is updated, automate using geolocation
  console.log('Sending location:', location)
  publishMessage('/app/locations/1', JSON.stringify(location))
}
