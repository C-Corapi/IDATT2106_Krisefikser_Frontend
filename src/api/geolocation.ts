import { setLocationSharing } from '@/api/user.ts'
import { isAuthenticated } from '@/api/authentication.ts'


if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
  navigator.permissions.query({ name: 'geolocation' }).then((status) => {
    status.onchange = () => {
      if (isAuthenticated) {
        setLocationSharing(status.state === 'granted');
      }
    };
  });
}



export function setUserDecisionForLocationSharing() {
  navigator.geolocation.getCurrentPosition(
    async () => {
      // User clicked "Allow"
      console.log('User allowed location access');
      await setLocationSharing(true);
    },
    async (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        // User clicked "Block"
        console.log('User denied location access');
        await setLocationSharing(false);
      } else {
        console.error('Geolocation error:', error.message);
      }
    }
  );
}

export const getCurrentCoordinates = async (): Promise<[number, number] | null> => {
  return new Promise((resolve) => {
    console.log('Attempting to fetch user location');

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log('Location fetched:', { latitude, longitude });
        resolve([latitude, longitude]);
      },
      async (error) => {
        console.error('Geolocation error:', error.message, { code: error.code });

        if (error.code === error.TIMEOUT) {
          console.warn('Retrying with extended timeout...');
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords;
              console.log('Retry successful:', { latitude, longitude });
              resolve([latitude, longitude]);
            },
            async (retryError) => {
              console.error('Retry geolocation failed:', retryError.message);
              const fallback = await getFallbackLocationFromIP();
              resolve(fallback);
            },
            { ...options, timeout: 30000 }
          );
        } else {
          const fallback = await getFallbackLocationFromIP();
          resolve(fallback);
        }
      },
      options
    );
  });
};

export const getFallbackLocationFromIP = async (): Promise<[number, number] | null> => {
  try {
    const response = await fetch("https://ipapi.co/json/");
    const data = await response.json();
    return [data.latitude, data.longitude];
  } catch (error) {
    console.error("IP-based geolocation failed:", error);
    return null;
  }
};
