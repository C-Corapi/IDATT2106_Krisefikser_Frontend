export const EVENT_TYPES = {
  BRANN: 'Brann',
  OVERSVØMMELSE: 'Oversvømmelse',
  JORDSKJELV: 'Jordskjelv',
  ORKAN: 'Orkan',
  TORNADO: 'Tornado',
  SKOGBRANN: 'Skogbrann',
  JORDSKRED: 'Jordskred',
  TSUNAMI: 'Tsunami',
  SKYTEEPISODE: 'Skyteepisode',
  BOMBING: 'Bombing',
  ATOMUHELL: 'Atomuhell',
  STRØMBRUDD: 'Strømbrudd',
  VANNMANGEL: 'Vannmangel',
  BROKOLLAPS: 'Brokollaps',
  SYKDOMSUTBRUDD: 'Sykdomsutbrudd'
} as const;

export type EventTypes = keyof typeof EVENT_TYPES | '';

export const CRISIS_LEVELS = {
  LOW: 'Lav',
  MEDIUM: 'Moderat',
  HIGH: 'Høy',
  CRITICAL: 'Kritisk'
} as const;

export type CrisisLevels = keyof typeof CRISIS_LEVELS;

export interface EventDTO {
  eventId?: number;
  description: string;
  eventType: EventTypes;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: CrisisLevels;
  startTime: Date;
  endTime: Date;
}

export function createBlankEvent(): EventDTO {
  return {
    eventType: '',
    description: '',
    latitude: 0,
    longitude: 0,
    radius: 0,
    crisisLevel: 'LOW',
    startTime: new Date(),
    endTime: new Date(),
  };
}



