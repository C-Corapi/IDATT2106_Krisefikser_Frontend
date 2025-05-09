import type { UserDTO } from '@/types/dto/UserDTO';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserStore = defineStore(
  'userStore',
  () => {
  const id = ref<number | null>(null);
  const role = ref<string | null>(null);
  const firstName = ref<string | null>(null);
  const lastName = ref<string | null>(null);
  const email = ref<string | null>(null);
  const householdId = ref<number | null>(null);
  const locationSharing = ref<boolean | null>(null);
  const latitude = ref<number | null>(null);
  const longitude = ref<number | null>(null);

  const setUser = (userData: UserDTO) => {
    id.value = userData.id ?? null;
    role.value = userData.role;
    firstName.value = userData.firstName;
    lastName.value = userData.lastName;
    email.value = userData.email;
    householdId.value = userData.householdId ?? null;
    locationSharing.value = userData.locationSharingEnabled ?? null;
    latitude.value = userData.latitude;
    longitude.value = userData.longitude;

    console.log('User data set in store:', );
  };

  const getUser = (): UserDTO => {
    return {
      id: id.value,
      role: role.value,
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      householdId: householdId.value,
      locationSharing: locationSharing.value,
      latitude: latitude.value,
      longitude: longitude.value,
    } as UserDTO;
  };



  const clearUser = () => {
    sessionStorage.removeItem('jwt');
    id.value = null;
    role.value = null;
    firstName.value = null;
    lastName.value = null;
    email.value = null;
    householdId.value = null;
    locationSharing.value = null;
    latitude.value = null;
    longitude.value = null;
  };

  return {

    setUser,
    getUser,
    clearUser,
    id,
    role,
    firstName,
    lastName,
    email,
    householdId,
    locationSharing,
    latitude,
    longitude,
  };
  },
  {
    persist: {
      storage: sessionStorage,
    },
  }
);
