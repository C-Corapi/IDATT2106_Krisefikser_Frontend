import { login, register, verifyAdminCode } from '@/api/authentication';
import type { Ref } from 'vue';
import { requestResetPasswordLink } from '@/api/email';
import {
  fetchLocations,
  subscribeToLocations,
  unsubscribeFromLocations
} from '@/api/householdLocations'
import { isAuthenticated, removeJwt, removeRefreshToken, setJwt } from './jwtService';
import { createWsClient } from '@/api/client/wsClient';
import { setUserDecisionForLocationSharing } from '@/api/geolocation';
import userService from './userService';
import type { RegisterRequest } from '@/types/dto/RegisterRequest';


const authService = {
  async authLogin(email: string, password: string, openAdminVerificationModal: Function): Promise<void> {
    try {
      const response = await login(email, password);
      if (response.status === 200) {
        setJwt(response.data.accessToken ?? null);
        await userService.fetchCurrentUser();
      }
    } catch (error: any) {
      console.error('Error in login', error);
      if (error.response && error.response.status === 403) {
        openAdminVerificationModal();
      } else {
        console.error('Login failed:', error);
      }
      throw error;
    }
  },

  async authRegister(registerRequest: RegisterRequest): Promise<void> {
    try {
      const response = await register(registerRequest);
      if (response.status === 200) {
        setJwt(response.data.accessToken ?? null);
        await userService.fetchCurrentUser();
      };
    } catch (error: any) {
      console.error('Error in register', error);
      throw error;
    }
  },

  async authAdminVerify(email: string, code: string): Promise<void> {
    console.log('Verifying admin code:', code);
    try {
      const response = await verifyAdminCode(email, code);
      if (response.status === 200) {
        setJwt(response.data.accessToken ?? null);
        await userService.fetchCurrentUser();
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  async authResetPassword(email: string, errorMessage: Ref<string>, showModal: Ref<boolean>): Promise<void> {
    console.log('Resetting password for email:', email);
    try {
      await requestResetPasswordLink(email);
      errorMessage.value = '';
      showModal.value = false;
    } catch (error) {
      errorMessage.value = 'Tilbakestilling av passord feilet.';
      console.error('Error resetting password:', error);
    }
  },

  async authLogout(): Promise<void> {
    try {
      unsubscribeFromLocations();
      removeJwt();
      removeRefreshToken();
      sessionStorage.removeItem('userStore');
      console.log('Logout successful');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },
  async addWsSubscriptions() {
    const token = sessionStorage.getItem('jwt');
    if (token) {
      subscribeToLocations()
      fetchLocations()
    }
  }
};

export default authService;
