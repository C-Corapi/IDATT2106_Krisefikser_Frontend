<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import FormInput from '@/components/common/FormInput.vue'
import type { GroupDto } from '@/types/dto/GroupDto.ts'
import { createGroup } from '@/api/emergencyGroup'
import { hasHousehold } from '@/api/household'

const title = 'Opprett beredskapsgruppe'
const description = 'Vennligst oppgi nødvendig informasjon for å opprette beredskapsgruppe.'

const groupNameText = 'Navn på beredskapsgruppe'
const groupNamePlaceholder = 'Skriv inn beredskapsgruppens navn'

const createButton = 'Opprett beredskapsgruppe'

const joinExistingText = 'Ønsker du å bli med i en eksisterende beredskapsgruppe?'
const joinExistingButton = 'Bli med i beredskapsgruppe med invitasjonskode'

const router = useRouter()

const errorMessage = ref('')
const groupName = ref('')

const isGroupNameValid = ref<boolean | undefined>(undefined)

const routeToGroupInviteCode = () => {
  router.push({ path: 'group-invite-code' }) //todo: switch to 'group-invite-code'
  console.log('Navigating to house invite code page...')
}

const validateGroupName = (householdName: string): boolean =>
  /^\p{L}+(?: \p{L}+)*$/u.test(householdName.trim())

// Watchers for dynamic validation
watch(groupName, (newValue) => {
  isGroupNameValid.value = validateGroupName(newValue)
})

const handleCreate = async () => {
  try {
    console.log('Validation states:', {
      isGroupNameValid: isGroupNameValid.value,
    })

    if (!isGroupNameValid.value) {
      errorMessage.value = 'Vennligs fyll inn de nødvendige feltene.'
      return
    }

    const GroupData = {
      name: groupName.value,
    } as GroupDto

    createGroup(groupName.value)
      .then((response) => {
        console.log('household created successfully:', response)
        // Handle success, e.g., navigate to another page or show a success message
      })
      .catch((error) => {
        console.error('Error creating household:', error)
        // Handle error, e.g., show an error message
      })
    console.log('group data:', GroupData)

    errorMessage.value = ''
    router.push({ path: '/storage' })
  } catch (error) {
    console.error('Error during registration:', error)
    errorMessage.value = 'Registrering feilet. Vennligst prøv igjen.'
  }
}

onMounted(() => {
  // Perform any necessary setup or data fetching here
  console.log('Component mounted')
  // Check if the user has a household
  hasHousehold()
    .then((response: boolean) => {
      if (!response) {
        console.log('User does not have a household')
        router.push({ path: '/create-household' }) // Redirect to create household page
      } else {
        console.log('User has a household, proceeding...')
      }
    })
    .catch((error) => {
      console.error('Error checking household membership:', error)
      });
})
</script>

<template>
  <main>
    <div class="register-container">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>

      <form @submit.prevent="handleCreate">
        <FormInput
          id="household-name"
          :label="groupNameText"
          :model-value="groupName"
          :placeholder="groupNamePlaceholder"
          :required="true"
          :is-valid="isGroupNameValid"
          @update:model-value="(value) => (groupName = value)"
        />
        <div>
          <button type="submit" :style="{ marginTop: '50px' }">{{ createButton }}</button>
        </div>
      </form>
      <div class="card">
        <h2>{{ joinExistingText }}</h2>
        <button class="register" @click="routeToGroupInviteCode">{{ joinExistingButton }}</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.register-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
  border-radius: 10px;
  padding-left: 10px;
  padding-right: 10px;
  padding-bottom: 20px;
  text-align: center;
}

h3 {
  margin-top: 20px;
  font-size: 24px;
}

#phone_number {
  width: 15vw;
}

input {
  width: 25vw;
  height: 4vh;
  border: none;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  padding: 10px;
  font-size: 16px;
}

label {
  margin: 10px;
}

/* Added error message styling */
.error-message {
  color: var(--color-danger-text);
  background-color: rgba(255, 77, 77, 0.1);
  border: 1px solid var(--color-danger);
  border-radius: 4px;
  padding: 10px 15px;
  margin: 10px 0;
  width: 80%;
  text-align: center;
  font-weight: 500;
}

h2 {
  color: var( --color-text-in-button);
}
</style>
