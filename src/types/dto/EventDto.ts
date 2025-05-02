export interface EventDto {
  id: number;
  description: string;
  eventCategory: string;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: string;
  startTime: Date;
  endTime: Date;
}
