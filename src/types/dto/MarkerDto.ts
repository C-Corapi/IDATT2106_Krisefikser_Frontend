import type { MarkerCategory } from "../Marker";

export interface MarkerDto {
  id?: number;
  name: string;
  description: string;
  address?: string;
  latitude: number;
  longitude: number;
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


