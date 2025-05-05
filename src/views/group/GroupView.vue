<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router';
import type { GroupDto } from '@/types/dto/GroupDto';
import { fetchGroup, getAllHouseholdsInGroup } from '@/api/apiEmergencyGroup.ts'
import HouseholdInGroup from '@/components/household_and_groups/HouseholdInGroup.vue'
import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts';
import InviteCodeCard from '@/components/household_and_groups/InviteCodeCard.vue'
import { getUserId } from '@/api/authentication.ts'

const route = useRoute()

const groupId = Number(route.params.groupId)
const group = ref<GroupDto>()
const isLoading = ref(true)
const error     = ref<string | null>(null);
const households = ref<HouseholdDto[]>([])
const ownerIds = ref<number[]>([])
const inviteCode = ref<string>('')

const currentUser = ref<number>(getUserId())


const isOwner = computed(() => {
  console.log('Current user ID:', getUserId());
  return ownerIds.value.includes(currentUser.value)
});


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
  } catch (err: any) {
    console.error('Error loading group data:', err)
    error.value = err.message || 'Noe gikk galt når data skulle hentes'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="intro">
    <h1>Beredskapsgruppe</h1>
    <h3>{{ group?.name }}</h3>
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
    <RouterLink to="/group/create-group">
      <button class="button">Gå til gruppens beredskapslager</button>
    </RouterLink>
  </div>
  <div class="grid-container">
    <InviteCodeCard
      v-if="isOwner"
      :invite-code="inviteCode"
    />
  </div>
</template>

