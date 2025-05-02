import { ref } from 'vue'
import type { UserMarker } from '@/types/UserMarker.ts'
import { apiClient } from '@/api/apiClient.ts'
import { publishMessage, wsClientSubscriptions } from '@/api/ws/wsClient.ts'
import type { UpdateLocationDto } from '@/types/dto/UpdateLocationDto.ts'
import { getEmail, getHouseholdId, isAuthenticated } from '@/api/authentication.ts'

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
  const householdId = getHouseholdId()
  wsClientSubscriptions.subscribeToTopic(`/topic/locations/${householdId}`, (message) => {
    console.log(message)
    const newLocation: UpdateLocationDto = JSON.parse(message.body)
    const existingLocation = locations.value.find((location) => location.email === newLocation.email)
    if (existingLocation) {
      existingLocation.latitude = newLocation.latitude
      existingLocation.longitude = newLocation.longitude
    } else {
      console.log('User not found in locations:', newLocation)
    }
  })
}

export function unsubscribeFromLocations() {
  const householdId = getHouseholdId()
  wsClientSubscriptions.unsubscribeFromTopic(`/topic/locations/${householdId}`)
}

function publishMyLocation(location: UpdateLocationDto) {
  const householdId = getHouseholdId()
  console.log('Sending location:', location)
  publishMessage(`/app/locations/${householdId}`, JSON.stringify(location))
}

let lastLat: number | null = null;
let lastLng: number | null = null;

const threshold = 0.00001;

navigator.geolocation.watchPosition((position) => {
  const { latitude, longitude } = position.coords;
  if (
    lastLat !== null &&
    lastLng !== null &&
    Math.abs(latitude - lastLat) < threshold &&
    Math.abs(longitude - lastLng) < threshold
  ) {
    // Ignore updates with minimal change
    return;
  }
  lastLat = latitude;
  lastLng = longitude;

  const email = getEmail();
  if (isAuthenticated && email) {
    const location: UpdateLocationDto = {
      email: email,
      latitude,
      longitude,
    };
    publishMyLocation(location);
  }
})
