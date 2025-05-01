export interface Event {
  eventId: number;
  description: string;
  eventType: string;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: string;
  startTime: Date;
  endTime: Date;
}
