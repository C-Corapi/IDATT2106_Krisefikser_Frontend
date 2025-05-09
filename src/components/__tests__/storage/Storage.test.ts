import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import Storage from '@/components/storage/Storage.vue'


vi.mock('@/api/storage', () => ({
  addItem: vi.fn(),
  deleteAllItemsOfType: vi.fn(),
  getAllItemsCategorized: vi.fn().mockResolvedValue([[], []]),
  getAllUnits: vi.fn().mockResolvedValue(['L', 'kg'])
}))

vi.mock('@/components/storage/StorageList.vue', () => ({
  default: {
    name: 'StorageList',
    props: ['title', 'items', 'isAdmin', 'category'],
    template: `<div class="mocked-storage-list"><slot /></div>`
  }
}))

vi.mock('@/components/storage/CreateItemModal.vue', () => ({
  default: {
    name: 'CreateItemModal',
    props: ['isOpen', 'category', 'units'],
    template: `<div v-if="isOpen" class="mocked-create-modal">CreateItemModal</div>`
  }
}))

vi.mock('@/components/storage/ViewItemModal.vue', () => ({
  default: {
    name: 'ViewItemModal',
    props: ['isOpen', 'itemThumbnail', 'isOwner', 'groupId'],
    template: `<div v-if="isOpen" class="mocked-view-modal">ViewItemModal</div>`
  }
}))

describe('Storage.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders checklist sections correctly', async () => {
    const wrapper = mount(Storage, {
      props: {
        isOwner: true,
        groupId: undefined
      }
    })

    await flushPromises()

    const checklistTitles = wrapper.findAll('.list-title')
    expect(checklistTitles.length).toBeGreaterThan(0)
    expect(checklistTitles[0].text()).toContain('Mat og Drikke')
  })

  it('renders 2 StorageList components', async () => {
    const wrapper = mount(Storage, {
      props: {
        isOwner: true,
        groupId: undefined
      }
    })

    await flushPromises()
    const storageLists = wrapper.findAllComponents({ name: 'StorageList' })
    expect(storageLists.length).toBe(2)
  })

  it('renders CreateItemModal when newItemModalOpen is true', async () => {
    const wrapper = mount(Storage, {
      props: {
        isOwner: true,
        groupId: undefined
      }
    })

    await flushPromises();

    // Trigger modal open
    (wrapper.vm as any).newItemModalOpen = true
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.mocked-create-modal').exists()).toBe(true)
  })

  it('renders ViewItemModal when viewItemModalOpen is true', async () => {
    const wrapper = mount(Storage, {
      props: {
        isOwner: true,
        groupId: undefined
      },
    })

    await flushPromises();

    (wrapper.vm as any).viewItemModalOpen = true
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.mocked-view-modal').exists()).toBe(true)
  })
})
