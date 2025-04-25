import type { ItemCategory } from '@/types/ItemCategory.ts';

export interface ItemThumbnail {
  type: string;
  amount: number;
  unit: string;
  category: ItemCategory;
}
