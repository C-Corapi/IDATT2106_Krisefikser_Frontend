import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import HouseholdMember from '../../household_and_groups/HouseholdMember.vue'
import { addItem, deleteItem, getAllItemsOfType, getAllItemNames } from '@/api/storage'

// Mock the API module
vi.mock('@/api/storage', () => ({
  addItem: vi.fn(),
  deleteItem: vi.fn(),
  getAllItemsOfType: vi.fn().mockResolvedValue([
    {
      id: 1,
      amount: 3,
      expirationDate: new Date('2025-01-01')
    }
  ]),
  getAllItemNames: vi.fn().mockResolvedValue([
    { name: 'Vann', unit: 'liter' },
    { name: 'Kjeks', unit: 'stk' }
  ])
}))

const mountView = () =>
  mount(HouseholdMember, {
    props: {
      mode: 'view',
      item: {
        name: 'Vann',
        unit: 'liter',
        firstExpirationDate: new Date('2025-01-01'),
        amount: 3,
        category: ''
      }
    }
  })

const mountCreate = () =>
  mount(HouseholdMember, {
    props: {
      mode: 'create',
      item: {
        name: '',
        expirationDate: '',
        amount: 0
      }
    }
  })

describe('HouseholdMember.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders in create mode with item types', async () => {
    const wrapper = mountCreate()
    await flushPromises()

    expect(wrapper.text()).toContain('Nytt element')
    expect(getAllItemNames).toHaveBeenCalled()
    expect(wrapper.findAll('option').length).toBeGreaterThan(0)
  })

  it('emits close when close button is clicked', async () => {
    const wrapper = mountView()
    await flushPromises()

    await wrapper.find('.modal-header .button').trigger('click')
    expect(wrapper.emitted()['close']).toBeTruthy()
  })
})
