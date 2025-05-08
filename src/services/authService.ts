import { login, register, verifyAdminCode } from '@/api/authentication';
import type { Ref } from 'vue';
import { requestResetPasswordLink } from '@/api/email';
import { unsubscribeFromLocations } from '@/api/householdLocations'
import { removeJwt, removeRefreshToken, setJwt } from './jwtService';
import userService from './userService';
import type { RegisterRequest } from '@/types/dto/RegisterRequest';
import locationService from '@/services/locationService.ts'


const authService = {
  async authLogin(email: string, password: string, openAdminVerificationModal: Function): Promise<void> {
    try {
      const response = await login(email, password);
      if (response.status === 200) {
        setJwt(response.data.accessToken ?? null);
        await locationService.setUserDecisionForLocationSharing();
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
        await locationService.setUserDecisionForLocationSharing();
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

  async authResetPasswordRequest(email: string): Promise<void> {
    console.log('Resetting password for email:', email);
    await requestResetPasswordLink(email);
  },

  async authVerifyPasswordUpdate(email: string): Promise<void> {
    await requestResetPasswordLink(email);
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
};

export default authService;
