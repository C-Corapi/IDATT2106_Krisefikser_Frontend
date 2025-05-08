import { ref, computed } from 'vue';
import { jwtDecode } from 'jwt-decode';

// Reactive token
const token = ref<string | null>(sessionStorage.getItem('jwt'));

// Set JWT
export const setJwt = (newToken: string) => {
  token.value = newToken; // Update the reactive token
  sessionStorage.setItem('jwt', newToken);
};

// Get JWT
export const getJwt = (): string | null => {
  return token.value; // Return the reactive token
};

// Check if token is expired
export const isTokenExpired = (token: string) => {
  try {
    const decodedToken = jwtDecode(token) as { exp: number };
    const currentTime = Math.floor(Date.now() / 1000);
    return decodedToken.exp < currentTime;
  } catch (error) {
    console.error('Error decoding token:', error);
    return true;
  }
};

// Check if token is valid
export const isTokenValid = () => {
  if (!token.value) {
    return false;
  }
  if (isTokenExpired(token.value)) {
    console.log('Token is expired');
    return false;
  } else {
    console.log('Token is valid');
    return true;
  }
};

// Computed property for authentication status
export const isAuthenticated = computed(() => isTokenValid());

// Get user ID from token
export const getUserId = () => {
  if (token.value) {
    const decodedToken = jwtDecode(token.value) as { sub: number };
    return Number(decodedToken.sub);
  }
};

// Computed property for admin status
export const isAdmin = computed(() => {
  if (token.value) {
    const decodedToken = jwtDecode(token.value) as { role: string };
    return decodedToken.role === 'ADMIN';
  }
});

// Remove JWT
export const removeJwt = () => {
  token.value = null; // Clear the reactive token
  sessionStorage.removeItem('jwt');
};

// Remove refresh token
export const removeRefreshToken = () => {
  document.cookie = 'refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/auth;';
};
