import { useUserStore } from '@/stores/userStore';
import { getCurrentUser, updateUser, deleteUser, updatePassword } from '@/api/user';
import authService from './authService';
import router from '@/router';
import type { UpdatePasswordDTO } from '@/types/dto/UpdatePasswordDTO';
import type { UserDTO } from '@/types/dto/UserDTO';
import { createWsClient } from '@/api/client/wsClient';
import { isAuthenticated } from './jwtService';
import { setUserDecisionForLocationSharing } from '@/api/geolocation';
import locationService from './locationService';


const userService = {
  async fetchCurrentUser(): Promise<void> {
    try {
      const userData = await getCurrentUser();
      if (!userData) {
        console.error('No user data found');
        return;
      }
      const userStore = useUserStore();
      userStore.setUser(userData);
      locationService.addWsSubscriptions();
      console.log('User data fetched and set in store:', userStore.getUser());
    } catch (error) {
      console.error('Error fetching current user:', error);
    }
  },

  async updateUserDetails(userDetails: UserDTO): Promise<void> {
    try {
      if (!userDetails) {
        console.error('No user data to update');
        return;
      }
      console.log('Updating user data:', userDetails);
      await updateUser(userDetails);
      this.fetchCurrentUser();
    } catch (error) {
      console.error('Error updating user details:', error);
    }
  },

  async deleteUser(): Promise<void> {
    try {
      await deleteUser();
      await authService.authLogout();
      await router.push('/');
    } catch (error) {
      console.error('Error deleting user account:', error);
    }
  },

  async userUpdatePassword(passwordDto: UpdatePasswordDTO): Promise<void> {
    try {
      await updatePassword(passwordDto);
    } catch (error) {
      console.error('Error changing password:', error);
    }
  },

  isUserInhousehold(): boolean {
    const userStore = useUserStore();
    return (userStore.householdId !== undefined && userStore.householdId !== null && userStore.householdId !== -1);
  }
};

export default userService;
