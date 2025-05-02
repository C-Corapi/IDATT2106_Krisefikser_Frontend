import type { MarkerCategory } from '@/types/Marker.ts'

export interface UserMarker {
  name: string;
  email: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}
