import { describe, expect, vi, test, beforeEach } from 'vitest';
import {
  addItem, deleteAllItemsOfType, deleteItem,
  getAllItemNames,
  getAllItemNamesInCategory,
  getAllItems, getAllItemsCategorized,
  getAllItemsOfType, getAllUnits, updateItem
} from '../storage'
import { apiClient } from '@/api/client/apiClient.ts';

vi.mock('../client/apiClient', () => ({
  apiClient: {
    ...vi.importActual('../client/apiClient'),
    get: vi.fn().mockResolvedValue({ data: {} }),
    patch: vi.fn().mockResolvedValue({ data: {} }),
    post: vi.fn().mockResolvedValue({ data: {} }),
    delete: vi.fn().mockResolvedValue({ data: {} }),
  },
}));

describe('storage api', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  describe('getAllItems', () => {
    beforeEach(() => {
      vi.clearAllMocks();
      vi.mocked(apiClient.get).mockResolvedValue({
        data: [{
          name: 'Ris',
          amount: 10,
          unit: 'KG',
          category: 'MAT_OG_DRIKKE',
          firstExpirationDate: '2025-01-01T00:00:00Z',
        }, {
          name: 'Vann',
          amount: 5,
          unit: 'LITER',
          category: 'MAT_OG_DRIKKE',
          firstExpirationDate: '2025-01-01T00:00:00Z',
        }, {
          name: 'Lommelykt',
          amount: 2,
          unit: 'STK',
          category: 'UTSTYR',
          firstExpirationDate: '2025-01-01T00:00:00Z',
        }, {
          name: 'Batterier',
          amount: 4,
          unit: 'STK',
          category: 'UTSTYR',
          firstExpirationDate: '2025-01-01T00:00:00Z',
        }]
      });
    });
    test('getAllItems for household', async () => {
      await getAllItems();
      expect(apiClient.get).toHaveBeenCalledWith('/household/storage/get-all');
      expect(apiClient.get).toHaveBeenCalledTimes(1);
    });
    test('getAllItems for group', async () => {
      const groupId = 1;
      await getAllItems(groupId);
      expect(apiClient.get).toHaveBeenCalledWith(`/emergency-group/storage/get-all/${groupId}`);
      expect(apiClient.get).toHaveBeenCalledTimes(1);
    });
    test('getAllItemsCategorized in household', async () => {
      const [foodItems, equimpmentItems] = await getAllItemsCategorized();
      expect(apiClient.get).toHaveBeenCalledWith('/household/storage/get-all');
      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(foodItems).toEqual([{
        name: 'Ris',
        amount: 10,
        unit: 'KG',
        category: 'MAT_OG_DRIKKE',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }, {
        name: 'Vann',
        amount: 5,
        unit: 'LITER',
        category: 'MAT_OG_DRIKKE',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }]);
      expect(equimpmentItems).toEqual([{
        name: 'Lommelykt',
        amount: 2,
        unit: 'STK',
        category: 'UTSTYR',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }, {
        name: 'Batterier',
        amount: 4,
        unit: 'STK',
        category: 'UTSTYR',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }]);
    });
    test('getAllItemsCategorized in group', async () => {
      const groupId = 1;
      const [foodItems, equimpmentItems] = await getAllItemsCategorized(groupId);
      expect(apiClient.get).toHaveBeenCalledWith(`/emergency-group/storage/get-all/${groupId}`);
      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(foodItems).toEqual([{
        name: 'Ris',
        amount: 10,
        unit: 'KG',
        category: 'MAT_OG_DRIKKE',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }, {
        name: 'Vann',
        amount: 5,
        unit: 'LITER',
        category: 'MAT_OG_DRIKKE',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }]);
      expect(equimpmentItems).toEqual([{
        name: 'Lommelykt',
        amount: 2,
        unit: 'STK',
        category: 'UTSTYR',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }, {
        name: 'Batterier',
        amount: 4,
        unit: 'STK',
        category: 'UTSTYR',
        firstExpirationDate: '2025-01-01T00:00:00Z',
      }]);
    });
    test('getAllItemsCategorized should throw', async () => {
      const errorResponse = new Error('400 Bad Request');
      vi.spyOn(apiClient, 'get').mockRejectedValue(errorResponse);
      await expect(getAllItemsCategorized()).rejects.toThrow('400 Bad Request');
      expect(apiClient.get).toHaveBeenCalledWith(`/household/storage/get-all`);
    })
  });
  describe('getAllItemsOfType', () => {
    beforeEach(() => {
      vi.clearAllMocks();
      vi.mocked(apiClient.get).mockResolvedValue({
        data: [{
          id: 0,
          expirationDate: '2025-01-01T00:00:00Z',
          amount: 10,
          donorId: null,
        }]
      });
    });
    test('getAllItemsOfType for household', async () => {
      const type = 'Ris';
      const items = await getAllItemsOfType(type);
      expect(apiClient.get).toHaveBeenCalledWith(`/household/storage/get-all/${type}`);
      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(items).toEqual([{
        id: 0,
        expirationDate: new Date('2025-01-01T00:00:00Z'),
        amount: 10,
        donorId: null,
      }]);
    });
    test('getAllItemsOfType for group', async () => {
      const type = 'Ris';
      const groupId = 1;
      const items = await getAllItemsOfType(type, groupId);
      expect(apiClient.get).toHaveBeenCalledWith(`/emergency-group/storage/get-all/${groupId}/${type}`);
      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(items).toEqual([{
        id: 0,
        expirationDate: new Date('2025-01-01T00:00:00Z'),
        amount: 10,
        donorId: null,
      }]);
    });
  });
  describe('getAllItemNames', () => {
    beforeEach(() => {
      vi.clearAllMocks();
      vi.mocked(apiClient.get).mockResolvedValue({
        data: [
          { name: 'Ris', unit: 'KG', category: 'MAT_OG_DRIKKE' },
          { name: 'Vann', unit: 'LITER', category: 'MAT_OG_DRIKKE' },
          { name: 'Lommelykt', unit: 'STK', category: 'UTSTYR' },
          { name: 'Batterier', unit: 'STK', category: 'UTSTYR' },
        ],
      });
    });
    test('getAllItemNames', async () => {
      const names = await getAllItemNames();
      expect(apiClient.get).toHaveBeenCalledWith('/items/get-all-types');
      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(names).toEqual([
        { name: 'Ris', unit: 'KG', category: 'MAT_OG_DRIKKE' },
        { name: 'Vann', unit: 'LITER', category: 'MAT_OG_DRIKKE' },
        { name: 'Lommelykt', unit: 'STK', category: 'UTSTYR' },
        { name: 'Batterier', unit: 'STK', category: 'UTSTYR' },
      ]);
    });
    test.each([
      ['MAT_OG_DRIKKE', ['Ris', 'Vann']],
      ['UTSTYR', ['Lommelykt', 'Batterier']],
    ])('getAllItemNamesInCategory with category %s', async (category, expected) => {
      const result = await getAllItemNamesInCategory(category);
      expect(result.map((item) => item.name)).toEqual(expected);
      expect(apiClient.get).toHaveBeenCalledWith('/items/get-all-types');
      expect(apiClient.get).toHaveBeenCalledTimes(1);
    });
  });
  test('getAllUnits', async () => {
    await getAllUnits();
    expect(apiClient.get).toHaveBeenCalledWith('/items/get-all-units');
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });
  describe('updateItem', () => {
    test('updateItem for household', async () => {
      const itemId = 1;
      const amount = 10;
      await updateItem(itemId, amount);
      expect(apiClient.patch).toHaveBeenCalledWith(`/household/storage/${itemId}/${amount}`);
      expect(apiClient.patch).toHaveBeenCalledTimes(1);
    });
    test('updateItem for group', async () => {
      const itemId = 1;
      const amount = 10;
      const groupId = 2;
      await updateItem(itemId, amount, groupId);
      expect(apiClient.patch).toHaveBeenCalledWith(`/emergency-group/storage/${groupId}/${itemId}/${amount}`);
      expect(apiClient.patch).toHaveBeenCalledTimes(1);
    });
  });
  describe('addItem', () => {
    test('addItem for household', async () => {
      const item = {
        name: 'Ris',
        amount: 10,
        expirationDate: '2025-01-01',
        unit: 'KG',
      };
      await addItem(item);
      expect(apiClient.post).toHaveBeenCalledWith('/household/storage/add', item);
      expect(apiClient.post).toHaveBeenCalledTimes(1);
    });
    test('addItem for group', async () => {
      const item = {
        name: 'Ris',
        amount: 10,
        expirationDate: '2025-01-01',
        unit: 'KG',
      };
      const groupId = 2;
      await addItem(item, groupId);
      expect(apiClient.post).toHaveBeenCalledWith(`/emergency-group/storage/add/${groupId}`, item);
      expect(apiClient.post).toHaveBeenCalledTimes(1);
    });
  });
  describe('deleteItem', () => {
    test('deleteItem for household', async () => {
      const itemId = 1;
      await deleteItem(itemId);
      expect(apiClient.delete).toHaveBeenCalledWith(`/household/storage/${itemId}`);
      expect(apiClient.delete).toHaveBeenCalledTimes(1);
    });
    test('deleteItem for group', async () => {
      const itemId = 1;
      const groupId = 2;
      await deleteItem(itemId, groupId);
      expect(apiClient.delete).toHaveBeenCalledWith(`/emergency-group/storage/${groupId}/${itemId}`);
      expect(apiClient.delete).toHaveBeenCalledTimes(1);
    });
  })
  test('deleteAllItemsOfType', async () => {
    const type = 'Ris';
    await deleteAllItemsOfType(type);
    expect(apiClient.delete).toHaveBeenCalledWith(`household/storage/remove-all/${type}`);
    expect(apiClient.delete).toHaveBeenCalledTimes(1);
  })
});
