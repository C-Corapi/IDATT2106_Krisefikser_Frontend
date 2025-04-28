<script setup lang="ts">
import { ref } from 'vue'
import UserModal from '../components/UserModal.vue'

interface NewUser {
  username: string;
  email: string;
}

interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

const inviteCode = '1234-5678-9101'

type Mode = 'view' | 'create'

// Dummy user data
const users = ref<User[]>([
  { id: 1, email: 'john@example.com', firstName: 'John', lastName: 'Doe' },
  { id: 2, email: 'jane@example.com', firstName: 'Jane', lastName: 'Smith' },
  { id: 3, email: 'alice@example.com', firstName: 'Alice', lastName: 'Brown' },
])

const selectedUser = ref<User | null | NewUser>(null)
const modalMode = ref<Mode>('view')

const openModal = (user: User) => {
  modalMode.value = 'view'
  selectedUser.value = user
}

const closeModal = () => {
  selectedUser.value = null
}

const openNewUserModal = () => {
  modalMode.value = 'create'
  selectedUser.value = {
    username: '',
    email: '',
  }
}

const handleDeleteUser = () => {
  if (selectedUser.value && 'id' in selectedUser.value) {
    users.value = users.value.filter(u => selectedUser.value && 'id' in selectedUser.value && u.id !== selectedUser.value.id)
  }
  closeModal()
}

</script>

<template>
  <div class="list-container">
    <div class="list-column">
      <h1 class="list-title">Min Husstand</h1>
      <h2 class="list-subtitle">Invitasjons Kode</h2>
      <h2 class="list-code">{{ inviteCode }}</h2>
      <ul class="entry-list">
        <li
          v-for="user in users"
          class="entry"
          :key="user.id"
          @click="openModal(user)"
        >
          <div class="entry-container">
            <div class="entry-text">
              <div class="entry-title">{{ user.firstName }} {{ user.lastName }}</div>
              <div class="entry-subtitle">{{ user.email }}</div>
            </div>
            <div class="entry-buttons">
              <button class="edit-button add" @click.stop=""></button>
                <button class="edit-button delete" @click.stop="handleDeleteUser"></button>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <UserModal
      :user="selectedUser"
      :mode="modalMode"
      @close="closeModal"
      @delete-user="handleDeleteUser"
    />
  </div>
</template>

<style scoped>

.list-code {
  border: 4px solid var(--color-orange);
  border-radius: 1rem;
  background-color: var(--color-blue);
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-header-text);
  margin-bottom: 1rem;
}

.entry-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.entry-buttons {
  display: flex;
  gap: 0.5rem;
}

.edit-button {
  width: 20px;
  height: 20px;
  background-color: var(--color-orange);
  border-radius: 1rem;
  padding: 0.1rem;
  color: var(--color-white);
  cursor: pointer;
}

.edit-button.add {
  background-color: rgb(41, 188, 0)

}
.edit-button.delete {
  background-color: rgb(255, 0, 0)
}

</style>
