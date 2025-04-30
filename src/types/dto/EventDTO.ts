export interface EventDTO {
  eventId: number;
  description: string;
  eventType: 'OVERSVØMMELSE' | 'BRANN' | 'JORDSKJELV' | 'ATOMUHELL';
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  startTime: number;
  endTime: number;
}


