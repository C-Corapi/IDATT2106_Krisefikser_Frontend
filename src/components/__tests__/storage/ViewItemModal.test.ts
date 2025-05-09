import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ViewItemModal  from '@/components/storage/ViewItemModal.vue'
import { ref } from 'vue'

vi.mock('@/api/storage', () => ({
  addItem: vi.fn(),
  deleteItem: vi.fn(),
  updateItem: vi.fn(),
  getAllItemsOfType: vi.fn().mockResolvedValue([]),
}))

vi.mock('@/stores/userStore', () => ({
  useUserStore: () => ({
    householdId: ref(1),
  }),
}))

describe('ViewItemModal.vue', () => {
  const mockItemThumbnail = {
    name: 'Vann',
    unit: 'L',
    amount: 10,
    category: 'Beverage',
    firstExpirationDate: new Date('2025-12-31'),
  }

  const defaultProps = {
    isOpen: true,
    itemThumbnail: mockItemThumbnail,
    groupId: undefined,
    isOwner: true,
  }

  it('renders modal when isOpen is true', async () => {
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    expect(wrapper.find('.modal-overlay').exists()).toBe(true)
    expect(wrapper.find('.modal-title').text()).toBe('Vann')
  })

  it('renders input fields for new item form when isOwner is true', () => {
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    expect(wrapper.find('#item-amount').exists()).toBe(true)
    expect(wrapper.find('#item-expiration-date').exists()).toBe(true)
    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('emits close when close button is clicked', async () => {
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    await wrapper.find('.modal-button').trigger('click')
    expect(wrapper.emitted().close).toBeTruthy()
  })

  it('displays fallback "Slett alt" button if groupId is null and isOwner is true', () => {
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    expect(wrapper.text()).toContain('Slett alt')
  })

  it('emits "delete" when "Slett alt" button is clicked', async () => {
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    await wrapper.findAll('.modal-button').at(-1)?.trigger('click')
    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')?.[0]).toEqual([mockItemThumbnail])
  })

  it('does not submit form if amount and expiration date are invalid', async () => {
    const { addItem } = await import('@/api/storage')
    const wrapper = mount(ViewItemModal, {
      props: defaultProps,
    })

    await wrapper.find('form').trigger('submit.prevent')
    expect(addItem).not.toHaveBeenCalled()
  })
})
