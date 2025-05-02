export const MARKER_CATEGORIES = {
  HJEM: 'Hjem',
  MØTESTED: 'Møtested',
  SYKEHUS: 'Sykehus',
  TILFLUKSROM: 'Tilfluktsrom',
  BRANNSTASJON: 'Brannstasjon',
  HJERTESTARTER: 'Hjertestarter',
  DRIVSTOFF: 'Drivstoff',
  VANNSTASJON: 'Vannstasjon',
  MATSTASJON: 'Matstasjon',
  INFORMASJON: 'Informasjon',
  UTSTYRSSENTRAL: 'Utstyrssentral'
} as const;

export type MarkerCategory = keyof typeof MARKER_CATEGORIES;

export interface MarkerDto {
  id?: number;
  name: string;
  description: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  category: MarkerCategory;
}

export interface MarkerDisplayDTO {
  id?: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}

// Define temporary marker and event objects
export function createBlankMarker(): MarkerDisplayDTO {
  return {
    name: '',
    description: '',
    category: "HJEM",
    latitude: 0,
    longitude: 0
  }
};


