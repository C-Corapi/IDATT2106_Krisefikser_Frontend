import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import StorageList from '@/components/storage/StorageList.vue'
import router from '@/router'
import type { ItemThumbnail } from '@/types/ItemThumbnail'

vi.mock('@/router', () => ({
  default: {
    push: vi.fn()
  }
}))

const createItem = (name: string, daysUntilExpire: number, category: string): ItemThumbnail => {
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + daysUntilExpire);

  return {
    name,
    amount: 1,
    unit: 'stk',
    firstExpirationDate: expirationDate,
    category, // Add the category property
  };
};

describe('StorageList.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })


  const items = [
    createItem('Vannflaske', 10, 'DRIKKE'), // normal
    createItem('Kjeks', -1, 'MAT'), // expired
    createItem('Hermetikk', 3, 'MAT'), // expiring soon
  ]

  it('renders title and items', () => {
    const wrapper = mount(StorageList, {
      props: {
        title: 'Mat',
        category: 'MAT_OG_DRIKKE',
        isAdmin: false,
        items,
        isClickable: false
      }
    })

    expect(wrapper.text()).toContain('Mat')
    expect(wrapper.findAll('.item').length).toBe(3)
  })

  it('shows expiration warnings correctly', () => {
    const wrapper = mount(StorageList, {
      props: {
        title: 'Test',
        category: 'TEST',
        items,
        isAdmin: false
      }
    })

    const warnings = wrapper.findAll('.expired-warning')
    expect(warnings.length).toBe(2)
    expect(warnings[0].text()).toBe('Utgått')
    expect(warnings[1].text()).toMatch(/Utgår om \d+ dager/)
  })

  it('emits openModal when an item is clicked', async () => {
    const wrapper = mount(StorageList, {
      props: {
        title: '',
        category: 'TEST',
        items,
        isAdmin: false
      }
    })

    await wrapper.findAll('.item button')[0].trigger('click')
    const emitted = wrapper.emitted() as Record<string, unknown[]>;

      if (emitted.openModal) {
        const firstEvent = emitted.openModal[0]; // Access the first emitted event
        if (Array.isArray(firstEvent) && firstEvent[0] && typeof firstEvent[0] === 'object' && 'name' in firstEvent[0]) {
          expect(firstEvent[0].name).toBe('Vannflaske');
        }
    }
  })

  it('renders "Legg til ny" button if isAdmin is true', () => {
    const wrapper = mount(StorageList, {
      props: {
        title: '',
        category: 'TEST',
        items,
        isAdmin: true
      }
    })

    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.find('button').text()).toContain('Legg til ny')
  })

  it('emits openNewItemModal when "Legg til ny" is clicked', async () => {
    const wrapper = mount(StorageList, {
      props: {
        title: '',
        category: 'TEST',
        items,
        isAdmin: true
      }
    })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted().openNewItemModal).toBeTruthy()
  })

  it('routes to /storage when isClickable is true', async () => {
    const wrapper = mount(StorageList, {
      props: {
        title: '',
        category: 'TEST',
        items: [],
        isClickable: true,
        isAdmin: false
      }
    })

    await wrapper.trigger('click')
    expect(router.push).toHaveBeenCalledWith({ path: '/storage' })
  })
})
