export const MARKER_CATEGORIES = {
  PERSON: 'Person',
  HJEM: 'Hjem',
  MØTESTED: 'Møtested',
  SYKEHUS: 'Sykehus',
  TILFLUKTSROM: 'Tilfluktsrom',
  BRANNSTASJON: 'Brannstasjon',
  HJERTESTARTER: 'Hjertestarter',
  DRIVSTOFF: 'Drivstoff',
  VANNFYLLING: 'Vannfylling',
  MATSTASJON: 'Matstasjon',
  INFORMASJON: 'Informasjon',
  UTSTYRSENTRAL: 'Utstyrsentral'
} as const;

export type MarkerCategory = keyof typeof MARKER_CATEGORIES;

export type AdminMarkerCategory = Exclude<MarkerCategory, 'HJEM' | 'MØTESTED'>;
export interface Marker {
  id?: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}

// Define temporary marker and event objects
export function createBlankMarker(): Marker {
  return {
    name: '',
    description: '',
    category: "SYKEHUS",
    latitude: 0,
    longitude: 0
  }
};


