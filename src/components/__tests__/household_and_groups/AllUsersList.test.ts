import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import AllUsersList from '@/components/household_and_groups/AllUsersList.vue';


const user = {
  id: 1,
  email: 'example@test.no',
  firstName: 'Ola',
  lastName: 'Normann',
  latitude: 10,
  longitude: -10,
  role: 'USER',
  householdId: 1,
  locationSharingEnabled: false,
}

const member =  {
  id: 1,
  firstName: 'Baby',
  lastName: 'Blue',
  memberType: 'BABY',
  housholdId: 1,
}

const householdName = 'Home';



describe('AllUsersList', () => {

  it('renders user list with correct titles and info', () => {
    const wrapper = mount(AllUsersList, {
      props: {
        title: householdName,
        users: [user],
        members: [member],
        ownerId: user.id,
        isMembers: false,
        isEditable: true,
      }
    });

    const title = wrapper.find('.list-title');
    expect(title.exists()).toBe(true);
    expect(title.text()).toBe(householdName);

    const users = wrapper.find('#user-list');
    expect(users.exists()).toBe(true);

    const members = wrapper.find('#member-list');
    expect(members.exists()).toBe(true);

    const entries = wrapper.findAll('li.entry')
    expect(entries.length).toBe(2)
  });

});
