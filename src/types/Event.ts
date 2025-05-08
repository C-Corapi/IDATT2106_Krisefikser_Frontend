export const EVENT_CATEGORIES = {
  OVERSVØMMELSE: 'Oversvømmelse',
  JORDSKJELV: 'Jordskjelv',
  ORKAN: 'Orkan',
  TORNADO: 'Tornado',
  BRANN: 'Brann',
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

export type EventCategories = keyof typeof EVENT_CATEGORIES | '';

export const CRISIS_LEVELS = {
  LOW: 'Lav',
  MEDIUM: 'Moderat',
  HIGH: 'Høy',
  CRITICAL: 'Kritisk'
} as const;

export type CrisisLevels = keyof typeof CRISIS_LEVELS;

export interface Event {
  id: number;
  description: string;
  eventCategory: EventCategories;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: CrisisLevels;
  startTime: Date;
  endTime: Date;
}

export function createBlankEvent(): Event {
  return {
    id: 0,
    eventCategory: '',
    description: '',
    latitude: 0,
    longitude: 0,
    radius: 0,
    crisisLevel: 'LOW',
    startTime: new Date(Date.now() + 60 * 60 * 1000), // 1 hour later
    endTime: new Date(Date.now() + 60 * 60 * 2000) // 2 hours later
  };
}
