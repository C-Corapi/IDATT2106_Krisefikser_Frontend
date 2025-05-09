import { describe, it, expect, vi, beforeEach } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import UsersList from '@/components/household_and_groups/UsersList.vue';
import { setHouseholdOwner, updateMember, addMember } from '@/api/household';

vi.mock('@/api/household', () => ({
  setHouseholdOwner: vi.fn().mockResolvedValue({}),
  updateMember: vi.fn().mockResolvedValue({ id: 1, firstName: 'John', lastName: 'Doe', memberType: 'ADMIN' }),
  addMember: vi.fn().mockResolvedValue({ id: 2, firstName: 'Jane', lastName: 'Smith', memberType: 'USER' }),
}));

vi.mock('@/router', () => ({
  default: {
    push: vi.fn(),
  }
}));

vi.mock('@/services/jwtService', () => ({
  getUserId: () => 42
}));

const users = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', memberType: 'USER' }, // UserDTO
  { id: 2, firstName: 'Alice', lastName: 'Smith', memberType: 'USER', email: 'john@example.com' }, // MemberDto
  { id: 42, firstName: 'Me', lastName: 'Myself', email: 'me@example.com', memberType: 'USER' }, // Current user
];

const member =  {
  id: 1,
  firstName: 'Baby',
  lastName: 'Blue',
  memberType: 'BABY',
  housholdId: 1,
}

describe('UsersList.vue', () => {
  const handleRemove = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders user list with correct titles and info', () => {
    const wrapper = mount(UsersList, {
      props: {
        users,
        isEditable: true,
        listTitle: 'Team',
        ownerId: 1,
        isMembers: false,
        handleRemove,
      }
    });

    expect(wrapper.text()).toContain('Team');
    expect(wrapper.text()).toContain('John Doe');
    expect(wrapper.text()).toContain('Alice Smith');
    expect(wrapper.text()).toContain('Me Myself');
    expect(wrapper.text()).toContain('Eier');
    expect(wrapper.text()).toContain('Deg');
  });

  it('calls handleRemove when remove is triggered', async () => {
    const wrapper = mount(UsersList, {
      props: {
        users,
        isEditable: true,
        isMembers: false,
        ownerId: 1,
        handleRemove,
      }
    });

    await wrapper.findAllComponents({ name: 'ListEntry' })[1].vm.$emit('remove');
    expect(handleRemove).toHaveBeenCalledWith(1);
  });

  it('opens AlertModal when editing a user', async () => {
    const wrapper = mount(UsersList, {
      props: {
        users,
        isEditable: true,
        ownerId: 1,
        isMembers: false,
        handleRemove,
      }
    });

    await wrapper.find('#edit-button').trigger('click');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'AlertModal' }).exists()).toBe(true);
  });

  it('opens MemberInput when editing a member', async () => {
    const wrapper = mount(UsersList, {
      props: {
        members: [member],
        isEditable: true,
        isMembers: true,
        ownerId: 1,
        handleRemove,
      }
    });

    await wrapper.find('button').trigger('click');
    await flushPromises();


    expect(wrapper.findComponent({ name: 'MemberInput' }).exists()).toBe(true);
  });

  it('adds a new member when saved', async () => {
    const wrapper = mount(UsersList, {
      props: {
        users: [],
        isEditable: true,
        isMembers: true,
        ownerId: 1,
        handleRemove,
      }
    });

    await wrapper.find('button').trigger('click');
    await flushPromises();

    await wrapper.findComponent({ name: 'MemberInput' }).vm.$emit('saveMember', { firstName: 'Jane', lastName: 'Smith' });
    await flushPromises();

    expect(addMember).toHaveBeenCalled();
  });

  it('updates an existing member when saved', async () => {
    const wrapper = mount(UsersList, {
      props: {
        members: [member],
        isEditable: true,
        isMembers: true,
        ownerId: 1,
        handleRemove,
      }
    });

    await wrapper.find('button').trigger('click');
    await flushPromises();

    await wrapper.findComponent({ name: 'MemberInput' }).vm.$emit('saveMember', { id: 2, firstName: 'Updated', lastName: 'Member', memberType: 'ADMIN' });

    expect(updateMember).toHaveBeenCalled();
  });

  it('sets user as owner via AlertModal confirm', async () => {
    const wrapper = mount(UsersList, {
      props: {
        users,
        isEditable: true,
        ownerId: 1,
        isMembers: false,
        handleRemove,
      }
    });

    await wrapper.findAllComponents({ name: 'ListEntry' })[0].vm.$emit('edit');
    await flushPromises();

    await wrapper.findComponent({ name: 'AlertModal' }).vm.$emit('confirm');
    await flushPromises();

    expect(setHouseholdOwner).toHaveBeenCalledWith(1);
  });
});
