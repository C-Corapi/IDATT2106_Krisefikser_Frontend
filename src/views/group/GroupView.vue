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
import AlertModal from '@/components/common/AlertModal.vue';
import InformationCard from '@/components/common/InformationCard.vue';
import MiniMap from '@/components/household_and_groups/MiniMap.vue';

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
const showModal = ref(false)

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

const closeAlert = () => {
  showModal.value = false
}

const handleConfirm = async () => {
  leaveEmergencyGroup()
  showModal.value = false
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
    <h3 class="list-title">{{ group?.name }}</h3>
  </div>
  <AlertModal
      v-if="showModal"
      :title="'Vil du forlate beredskapsgruppen?'"
      :description="'Dersom du forlater beredskapsgruppen, vil du miste tilgang til alle lagrede data og funksjoner knyttet til beredskapsgruppen.'"
      :visible="showModal"
      :close-text="'Avbryt'"
      :confirm-text="'Bekreft'"
      @close="closeAlert"
      @confirm="handleConfirm"
    >
    </AlertModal>
  <div class="grid-container">
    <HouseholdInGroup
      v-if="households.length > 0"
      :listTitle="'Husstander i gruppen'"
      :households="households"
      :isEditable="false"></HouseholdInGroup>
    <p v-else>Ingen husstander i denne gruppen.</p>
    <div v-if="isLoading" class="loading">Laster inn kart...</div>

    <MiniMap v-else
      :markers="households.map(h => h.location)"
      :center="[households[0]?.location.latitude, households[0]?.location.longitude]"
      :zoom="15"
    />
  </div>
  <div class="grid-container">
    <InformationCard
      :title="'Se din husstand'"
      :description="'Trykk her for gå til oversikten over din egen husstand.'"
      :link="'/household'"
      />
    <InformationCard
      :title="'Gå til gruppens beredskapslager'"
      :description="'Trykk her for å gå til gruppens beredskapslager.'"
      :link="'/group/' + groupId + '/storage'"
    />
    <InformationCard
      @click="showModal = true"
      v-if="isOwner"
      :title="'Forlat beredskapsgruppe'"
      :description="'Trykk her for å forlate beredskapsgruppen.'"
      :danger="true"
    />
  </div>
  <div class="grid-container">
    <InviteCodeCard
      v-if="isOwner"
      :invite-code="inviteCode"
    />
  </div>
  </main>
</template>

