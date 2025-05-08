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
    return await getFallbackLocationFromIP();
  }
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
