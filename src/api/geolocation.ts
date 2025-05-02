import { setLocationSharing } from '@/api/user.ts'
import { isAuthenticated } from '@/api/authentication.ts'

navigator.permissions.query({ name: 'geolocation' }).then((status) => {
  status.onchange = () => {
    if (isAuthenticated) {
      setLocationSharing(status.state === 'granted');
    }
  };
});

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
