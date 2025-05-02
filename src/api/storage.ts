import { apiClient } from '@/api/apiClient.ts';
import { errorHandler } from '@/api/errorHandler.ts';
import { isAxiosError } from 'axios';
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts';
import type { Item } from '@/types/Item.ts';
import type { NewItem } from '@/types/dto/NewItem.ts';
import type { ItemDTO } from '@/types/dto/ItemDTO.ts';
import type { ItemType } from '@/types/ItemType.ts'

// get all items categorised by type
export async function getAllItemsByType(): Promise<ItemThumbnail[]> {
  try {
    const response = await apiClient.get('/household/storage/get-all');
    console.log(response);
    return response.data;
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error);
    }
    throw error;
  }
}

// get all items of a type
export async function getAllItemsOfType(type: string): Promise<Item[]> {
  try {
    const response = await apiClient.get(`/household/storage/get-all/${type}`);
    console.log(response.data);
    return response.data.map((item: ItemDTO) => ({
      id: item.id,
      amount: item.amount,
      expirationDate: new Date(item.expirationDate),
    }));
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error);
    }
    throw error;
  }
}

// get all item types
export async function getAllItemTypes(): Promise<ItemType[]> {
  try {
    const response = await apiClient.get(`/items/get-all-types`)
    return response.data;
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// get all units
export async function getAllUnits(): Promise<string[]> {
  try {
    const response = await apiClient.get(`/items/get-all-units`)
    return response.data;
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// update item
export async function updateItem(itemId: number, amount: number) {
  try {
    await apiClient.patch(`/household/storage/${itemId}/${amount}`)
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// add item
export async function addItem(item: NewItem) {
  try {
    await apiClient.post('/household/storage/add', item)
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// delete item
export async function deleteItem(id: number) {
  try {
    await apiClient.delete(`/household/storage/${id}`)  //Change url
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// delete all items of type
export async function deleteAllItemsOfType(type: string) {
  try {
    await apiClient.delete(`household/storage/remove-all/${type}`);
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}
