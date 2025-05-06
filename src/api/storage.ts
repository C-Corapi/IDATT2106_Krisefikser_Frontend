import { apiClient } from '@/api/client/apiClient'
import { errorHandler } from '@/api/errorHandler.ts'
import { isAxiosError } from 'axios'
import type { ItemThumbnail } from '@/types/ItemThumbnail.ts'
import type { Item } from '@/types/Item.ts'
import type { NewItem } from '@/types/dto/NewItem.ts'
import type { ItemDTO } from '@/types/dto/ItemDTO.ts'
import type { ItemName } from '@/types/ItemName.ts'

// get all items
export async function getAllItems(groupId: number | null = null): Promise<ItemThumbnail[]> {
  try {
    if (groupId) {
      const response = await apiClient.get(`/emergency-group/storage/get-all/${groupId}`)
      return response.data
    } else {
      const response = await apiClient.get('/household/storage/get-all')
      return response.data
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// get all items categorized
export async function getAllItemsCategorized(groupId: number | null = null): Promise<[ItemThumbnail[], ItemThumbnail[]]> {
  const foodItems = []
  const equipment = []
  try {
    const items = await getAllItems(groupId)
    for (const item of items) {
      if (item.category == 'MAT_OG_DRIKKE') {
        foodItems.push(item)
      } else if (item.category == 'UTSTYR') {
        equipment.push(item)
      }
    }
    return [foodItems, equipment]
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// get all items of a type
export async function getAllItemsOfType(type: string, groupId: number | null = null): Promise<Item[]> {
  try {
    let response;
    if (groupId) {
      response = await apiClient.get(`/emergency-group/storage/get-all/${groupId}/${type}`)
    } else {
      response = await apiClient.get(`/household/storage/get-all/${type}`)
    }
    return response.data.map((item: ItemDTO) => ({
      id: item.id,
      amount: item.amount,
      expirationDate: new Date(item.expirationDate),
      donorId: item.donorId,
    }))
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// get all item types
export async function getAllItemNames(): Promise<ItemName[]> {
  try {
    const response = await apiClient.get(`/items/get-all-types`)
    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// get all item names in category
export async function getAllItemNamesInCategory(category: string): Promise<ItemName[]> {
  try {
    const names = await getAllItemNames()
    return names.filter((name) => name.category === category)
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
    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// update item
export async function updateItem(itemId: number, amount: number, groupId: number | null = null) {
  try {
    if (groupId) {
      await apiClient.patch(`/emergency-group/storage/${groupId}/${itemId}/${amount}`)
    } else {
      await apiClient.patch(`/household/storage/${itemId}/${amount}`)
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// add item
export async function addItem(item: NewItem, groupId: number | null = null) {
  try {
    console.log('Adding item:', item)
    if (groupId) {
      await apiClient.post(`/emergency-group/storage/add/${groupId}`, item)
    } else {
      await apiClient.post('/household/storage/add', item)
    }
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}

// delete item
export async function deleteItem(id: number, groupId: number | null = null) {
  try {
    if (groupId) {
      await apiClient.delete(`/emergency-group/storage/${groupId}/${id}`)
    } else {
      await apiClient.delete(`/household/storage/${id}`)
    }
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
    await apiClient.delete(`household/storage/remove-all/${type}`)
  } catch (error) {
    if (isAxiosError(error)) {
      errorHandler(error)
    }
    throw error
  }
}
