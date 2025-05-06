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

// Define marker for not logged in users
export function createPublicPositionMarker(): Marker {
  const time = new Date();
  const formattedDate = time.toLocaleDateString('nb-NO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const formattedTime = time.toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  return {
    name: 'Din Posisjon',
    description: `Posisjon ved ${formattedDate} ${formattedTime}`,
    category: "PERSON",
    latitude: 0,
    longitude: 0
  };
}



