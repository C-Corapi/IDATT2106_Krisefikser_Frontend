import type { MarkerCategory } from '@/api/apiMapMarker.ts'

export interface UserMarker {
  name: string;
  email: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}
