import type { CrisisLevels } from '../Event';
import type { EventCategories } from '../Event';

export interface EventDto {
  id?: number;
  description: string;
  eventCategory: EventCategories;
  latitude: number;
  longitude: number;
  radius: number;
  crisisLevel: CrisisLevels;
  startTime: Date;
  endTime: Date;
}

