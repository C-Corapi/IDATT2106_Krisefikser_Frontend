<script setup lang="ts">
import { ref } from 'vue'
import EntryContainer from '@/components/household_and_groups/ListEntry.vue'
import type { HouseholdDto } from '@/types/dto/HouseholdDto.ts'
import { getLocationByCoordinates } from '@/api/nominatimLocation'
import { onMounted, watch } from 'vue'

const props = defineProps({
  listTitle: {
    type: String,
    required: false,
  },
  households: {
    type: Array as () => Array<HouseholdDto>,
    default: () => [],
  },
  isEditable: {
    type: Boolean,
    default: false,
  },
  ownerId: {
    type: Number,
    required: false,
  },
  handleRemove: {
    type: Function,
    required: false,
  },
})

const addresses = ref<Record<number, string>>({})

async function householdAddress(h: HouseholdDto): Promise<string> {
  return await getLocationByCoordinates(
    h.location.latitude,
    h.location.longitude
  )
}

onMounted(loadAllAddresses)
watch(() =>
  props.households,
  loadAllAddresses,
  { immediate: true }
)

async function loadAllAddresses() {
  const map: Record<number, string> = {}
  for (const h of props.households) {
    try {
      map[h.id] = await householdAddress(h)
    } catch {
      map[h.id] = 'Kunne ikke hente adresse'
    }
  }
  addresses.value = map
  console.log('Addresses:', addresses.value)
}
</script>

<template>
  <ul class="entry-list">
    <li>
      <h2 v-if="households.length > 0 && !isEditable" class="entry-title">{{ listTitle }}</h2>
    </li>
    <li v-for="(household, index) in households" :key="household.id ?? index" class="entry">
      <EntryContainer
        :title="household.name"
        :subTitle="addresses[household.id] || 'laster...'"
        :isEditable="isEditable"
        @edit="$emit('edit', household)"
      />
    </li>
  </ul>
</template>

<style scoped></style>
