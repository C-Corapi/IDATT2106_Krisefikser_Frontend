import { useUserStore } from "@/stores/userStore";
import { isAuthenticated } from "./jwtService";
import type { UpdateLocationDto } from "@/types/dto/UpdateLocationDto";
import { fetchLocations, publishMyLocation, subscribeToLocations } from "@/api/householdLocations";
import userService from "./userService";

const locationService = {
  updateCurrentLocation(): void {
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
        const userStore = useUserStore();

        const email = userStore.email;
        if (isAuthenticated.value && userService.isUserInhousehold() && email) {
          const location: UpdateLocationDto = {
            email: email,
            latitude,
            longitude,
          };
          publishMyLocation(location);
        }
      });
    }
  },
  async addWsSubscriptions() {
    if (isAuthenticated.value && userService.isUserInhousehold()) {
      subscribeToLocations()
      fetchLocations()
    }
  }
}

export default locationService;

