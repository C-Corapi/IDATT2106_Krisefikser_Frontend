import { ref } from 'vue'
import { apiClient } from '@/api/client/apiClient'
import { publishMessage, wsClientSubscriptions } from '@/api/client/wsClient'
import type { UserMarkerDto } from '@/types/dto/UserMarkerDto'
import type { UpdateLocationDto } from '@/types/dto/UpdateLocationDto.ts'
import type { Marker } from '@/types/Marker.ts'
import { useUserStore } from '@/stores/userStore'
import { isAuthenticated } from '@/services/jwtService'

export const locations = ref<Marker[]>([])
const userStore = useUserStore()

export async function fetchLocations() {
  try {
    console.log('Fetching all user locations')
    const response = await apiClient.get('/household/get-user-locations')
    // TODO: map from UserMarkerDto to UserMarker and add category
    locations.value = response.data.map((marker: UserMarkerDto) => ({
      name: marker.name,
      description: marker.email,
      latitude: marker.latitude,
      longitude: marker.longitude,
      category: 'PERSON',
    })) as Marker[]

    console.log('Fetched locations:', locations.value)
  } catch (error) {
    console.error('Error fetching markers:', error)
  }
}

export function subscribeToLocations() {
  const householdId = userStore.householdId;
  wsClientSubscriptions.subscribeToTopic(`/topic/locations/${householdId}`, (message) => {
    console.log(message)
    const newmarker: UpdateLocationDto = JSON.parse(message.body)
    const existingmarker = locations.value.find((marker) => marker.description === newmarker.email)
    if (existingmarker) {
      existingmarker.latitude = newmarker.latitude
      existingmarker.longitude = newmarker.longitude
    } else {
      console.log('User not found in markers:', newmarker)
    }
  })
}

export function unsubscribeFromLocations() {
  const householdId = userStore.householdId;
  if (!householdId) {
    console.error('Household ID is not available. Cannot unsubscribe from locations.')
    return
  }
  console.log('Unsubscribing from locations for household ID:', householdId)
  wsClientSubscriptions.unsubscribeFromTopic(`/topic/locations/${householdId}`)
}

function publishMyLocation(marker: UpdateLocationDto) {
  const householdId = userStore.householdId;
  console.log('Sending marker:', marker)
  publishMessage(`/app/locations/${householdId}`, JSON.stringify(marker))
}

let lastLat: number | null = null;
let lastLng: number | null = null;

const threshold = 0.00001;
if (typeof navigator !== 'undefined' && navigator.geolocation?.watchPosition) {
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

    const email = userStore.email;
    if (isAuthenticated.value && email) {
      const location: UpdateLocationDto = {
        email: email,
        latitude,
        longitude,
      };
      publishMyLocation(location);
    }
  })
}
