<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router';
import type { GroupDto } from '@/types/dto/GroupDto';
import { fetchGroup, getAllHouseholdsInGroup, leaveGroup } from '@/api/emergencyGroup'
import HouseholdInGroup from '@/components/household_and_groups/HouseholdInGroup.vue'
import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts';
import InviteCodeCard from '@/components/household_and_groups/InviteCodeCard.vue'
import { getUserId } from '@/services/jwtService';
import { useRouter } from 'vue-router'

const route = useRoute()

const groupId = Number(route.params.groupId)
const group = ref<GroupDto>()
const isLoading = ref(true)
const error     = ref<string | null>(null);
const households = ref<HouseholdDto[]>([])
const ownerIds = ref<number[]>([])
const inviteCode = ref<string>('')
const router = useRouter()

const currentUser = ref<number>()


const isOwner = ref(false)

const routeToGroupStorage = () => {
  router.push({
    path: "/group/" + groupId + "/storage",
  })
  console.log('Navigating to group storage view')
}

const routeBackToHousehold = () => {
  router.push({
    path: '/household',
  })
  console.log('Navigating back to household view')
}

const leaveEmergencyGroup = () => {
  leaveGroup(groupId)
    .then(() => {
      console.log('Successfully left the group')
      router.push('/household')
    })
    .catch((error) => {
      console.error('Error leaving the group:', error)
    })
}

onMounted(async() => {
  isLoading.value = true
  error.value     = null

  try {
    // fire both requests in parallel
    const [fetchedGroup, groupHouseholds] = await Promise.all([
      fetchGroup(groupId),
      getAllHouseholdsInGroup(groupId),
    ])
    group.value      = fetchedGroup
    households.value = groupHouseholds
    ownerIds.value   = groupHouseholds.map(h => h.adminId)
    inviteCode.value = fetchedGroup.inviteCode
    currentUser.value = getUserId() ?? 0
    isOwner.value = ownerIds.value.includes(currentUser.value)
  } catch (err) {
    console.error('Error loading group data:', err)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <main>
    <div class="intro">
      <h1>Beredskapsgruppe</h1>
      <h2 class="list-title">{{ group?.name }}</h2>
    </div>
    <div class="grid-container">
      <household-in-group
        v-if="households.length > 0"
        :listTitle="'Husstander i gruppen'"
        :households="households"
        :isEditable="false"></household-in-group>
      <p v-else>Ingen husstander i denne gruppen.</p>
    </div>
    <div class="grid-container">
      <button class="button" @click="routeBackToHousehold">
        Tilbake til husstand
      </button>
      <button class="button" @click="routeToGroupStorage">
        Gå til gruppens beredskapslager
      </button>
      <button
        v-if="isOwner"
        class="button"
        @click="leaveEmergencyGroup">
        Forlat beredskapsgruppen
      </button>
    </div>
    <div class="grid-container">
      <InviteCodeCard
        v-if="isOwner"
        :invite-code="inviteCode"
      />
    </div>
  </main>
</template>

