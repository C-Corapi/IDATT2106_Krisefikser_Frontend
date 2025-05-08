import { useUserStore } from "@/stores/userStore";
import { isAuthenticated } from "./jwtService";
import type { UpdateLocationDto } from "@/types/dto/UpdateLocationDto";
import { fetchLocations, publishMyLocation, subscribeToLocations } from "@/api/householdLocations";
import userService from "./userService";
import { setLocationSharing } from '@/api/user.ts'

const locationService = {
  lastLat: null as number | null,
  lastLng: null as number | null,
  threshold: 0.00001,
  watchId: null as number | null,
  updateCurrentLocation(position: GeolocationPosition): void {
    const { latitude, longitude } = position.coords;
    console.log(this.lastLat, this.lastLng);
    if (
      this.lastLat !== null &&
      this.lastLng !== null &&
      Math.abs(latitude - this.lastLat) < this.threshold &&
      Math.abs(longitude - this.lastLng) < this.threshold
    ) {
      // Ignore updates with minimal change
      return;
    }
    this.lastLat = latitude;
    this.lastLng = longitude;
    const userStore = useUserStore();
    console.log('Updating location:', { latitude, longitude });
    const email = userStore.email;
    if (isAuthenticated.value && userService.isUserInhousehold() && email) {
      const location: UpdateLocationDto = {
        email: email,
        latitude,
        longitude,
      };
      publishMyLocation(location);
    }
  },
  watchLocation (): void {
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId);
    }
    this.watchId = navigator.geolocation.watchPosition((position) => {
      this.updateCurrentLocation(position);
    });
  },
  async setUserDecisionForLocationSharing(): Promise<void> {
    try {
      const coordinates = await this.getCurrentCoordinates();
      if (coordinates) {
        console.log('User allowed location access:', coordinates);
        await setLocationSharing(true);
        this.watchLocation();
      } else {
        console.log('User denied location access or fallback failed');
        await setLocationSharing(false);
      }
    } catch (error) {
      console.error('Error determining location sharing decision:', error);
      await setLocationSharing(false);
    }
  },
  async getCurrentCoordinates(): Promise<[number, number] | null> {
    console.log('Attempting to fetch user location');

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    const getPosition = (opts: PositionOptions): Promise<[number, number]> => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            console.log('Location fetched:', { latitude, longitude });
            resolve([latitude, longitude]);
          },
          reject,
          opts
        );
      });
    };

    try {
      return await getPosition(options);
    } catch (error: any) {
      console.error('Geolocation error:', error.message, { code: error.code });

      if (error.code === error.PERMISSION_DENIED) {
        console.warn('User denied location access — skipping fallback.');
        return null;
      }

      if (error.code === error.TIMEOUT) {
        console.warn('Retrying with extended timeout...');
        try {
          return await getPosition({ ...options, timeout: 30000 });
        } catch (retryError: any) {
          console.error('Retry failed:', retryError.message);
        }
      }

      console.log('Attempting fallback via IP location...');
      return await this.getFallbackLocationFromIP();
    }
  },
  async getFallbackLocationFromIP(): Promise<[number, number] | null> {
    try {
      const response = await fetch("https://ipapi.co/json/");
      const data = await response.json();
      return [data.latitude, data.longitude];
    } catch (error) {
      console.error("IP-based geolocation failed:", error);
      return null;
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

