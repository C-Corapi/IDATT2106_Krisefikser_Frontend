export interface UserDTO {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  latitude: number;
  longitude: number;
  role: string;
  householdId?: number;
  locationSharingEnabled?: boolean;
}
