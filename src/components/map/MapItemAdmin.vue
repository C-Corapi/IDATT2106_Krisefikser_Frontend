<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { Pencil, X, Trash2, Check, RotateCcw as Restore } from 'lucide-vue-next';

import type { Marker } from '@/types/Marker';
import type { MarkerCategory } from '@/types/Marker';
import { MARKER_CATEGORIES } from '@/types/Marker';
import { createBlankMarker } from '@/types/Marker';
import { createMarker, updateMarker, deleteMarker } from '@/api/apiMapMarker';

import type { Event } from '@/types/Event';
import { createBlankEvent } from '@/types/Event';
import { EVENT_CATEGORIES } from '@/types/Event';
import { createEvent, updateEvent, deleteEvent } from '@/api/apiMapEvent';
import { CRISIS_LEVEL_LIST } from '@/components/map/useMapIcons';

import InputText from '@/components/common/InputText.vue';
import InputSelector from '@/components/common/InputSelect.vue';
import InputTime from '@/components/common/InputTime.vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'
import { nb } from 'date-fns/locale';

// =============================
// PROPS / EMITS
// =============================
const props = defineProps<{
  selectedItem: Marker | Event | null;
  createMarker: boolean;
  createEvent: boolean;
  isEditing: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'update', item: Marker | Event): void;
  (e: 'create', item: Marker | Event): void;
}>();

// =============================
// STATE / REFS
// =============================
const backup = ref<Marker | Event | null>(null);
const startDate = ref<Date | null>(null);
const endDate = ref<Date | null>(null);
let localItem = ref<Marker | Event | null>(null);
const createMode = ref(false);

// =============================
// COMPUTED
// =============================
const isMarker = computed(() => isMarkerType(localItem.value));
const isEvent = computed(() => isEventType(localItem.value));
const editMode = ref(props.isEditing);
watch(
  () => props.isEditing,
  (newVal) => {
    editMode.value = newVal;
  }
);

const EXCLUDED_MARKER_CATEGORIES: MarkerCategory[] = ['HJEM', 'MØTESTED', 'PERSON'];

const markerCategoryOptions = Object.entries(MARKER_CATEGORIES)
  .filter(([value]) => !EXCLUDED_MARKER_CATEGORIES.includes(value as MarkerCategory))
  .map(([value, label]) => ({
    value: value as MarkerCategory,
    label,
  }));

const isRestrictedMarker = computed(() => {
  if (localItem.value && isMarker.value) {
    const item = localItem.value as Marker;
    return EXCLUDED_MARKER_CATEGORIES.includes(item.category);
  }
  return false;
});

const eventCategoryOptions = Object.entries(EVENT_CATEGORIES).map(([value, label]) => ({
  value: value as Event['eventCategory'],
  label,
}));

// =============================
// WATCHERS
// =============================
// Watch for changes in selectedItem prop, and update localItem and backup accordingly
// Backups is used to restore the item if the user cancels the edit
watch(
  () => props.selectedItem,
  (val) => {
    // Update both localItem and backup
    localItem.value = val ? JSON.parse(JSON.stringify(val)) : null;
    backup.value = val ? JSON.parse(JSON.stringify(val)) : null;
    if (val && isEvent.value) {
      startDate.value = new Date((val as Event).startTime);
      endDate.value = new Date((val as Event).endTime);
    } else {
      startDate.value = null;
      endDate.value = null;
    }
    editMode.value = false;
  },
  { immediate: true, deep: true }
);

// CREATE MODE
watch(
  () => [props.createMarker, props.createEvent],
  ([createMarker, createEvent]) => {
    if (createMarker) {
      console.log('Initializing blank MARKER');
      localItem.value = JSON.parse(JSON.stringify(createBlankMarker()));
      createMode.value = true;
      editMode.value = false;
      startDate.value = null;
      endDate.value = null;
    } else if (createEvent) {
      console.log('Initializing blank EVENT');
      localItem.value = JSON.parse(JSON.stringify(createBlankEvent()));
      createMode.value = true;
      editMode.value = false;
      startDate.value = new Date();
      endDate.value = new Date();
    }
  },
  { immediate: true }
);

// =============================
// METHODS
// =============================
function isMarkerType(item: Marker | Event | null): item is Marker {
  return item !== null && 'category' in item;
}

function isEventType(item: Marker | Event | null): item is Event {
  return item !== null && 'crisisLevel' in item;
}

function isActiveLevel(level: string): boolean {
  if (localItem.value && isEvent.value) {
    const item = localItem.value as Event;
    return item.crisisLevel === level;
  }
  return false;
}

function toggleCrisisLevel(level: string) {
  if (localItem.value && isEvent.value) {
    const event = localItem.value as Event;
    event.crisisLevel = level as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  } else {
    console.warn('Cannot toggle crisis level: Invalid item or not an event', {
      localItem: localItem.value,
      isEvent: isEvent.value,
    });
  }
}

function handleSave() {
  if (!localItem.value) return;

  if (isEvent.value) {
    const event = localItem.value as Event;
    if (!startDate.value || !endDate.value) return;
    event.startTime = startDate.value;
    event.endTime = endDate.value;

    if (createMode.value) {
      createEvent(event);
    } else {
      updateEvent(event);
      emit('update', event);
    }
  } else if (isMarker.value) {
    if (createMode.value) {
      createMarker(localItem.value as Marker);
    } else {
      updateMarker(localItem.value as Marker);
    }
  }

  editMode.value = false;
  createMode.value = false;
}

function handleRestore() {
  if (!backup.value) {
    console.warn('Restore failed: No backup available'); // Debug
    return;
  }
  console.log('Restoring from backup:', backup.value); // Debug
  localItem.value = JSON.parse(JSON.stringify(backup.value));
}

function handleDelete() {
  if (!localItem.value) return;

  if (isEvent.value) {
    deleteEvent(localItem.value as Event);
    emit('close');
  } else {
    if (localItem.value?.id !== undefined) {
      deleteMarker(localItem.value.id);
      console.log('Deleting marker with ID:', localItem.value.id); // Debug
      localItem.value = null; // Clear selected item
    } else {
      console.warn('Cannot delete marker: ID is undefined');
    }
    console.log('Removing marker:', localItem.value); // Debug
  }

  localItem.value = null;
  editMode.value = false;
}

</script>

<template>
  <div v-if="localItem || createMode" class="container">
    <!-- Admin buttons -->
    <div class="group admin">
      <div class="admin-btn-group">
        <div class="admin-btn-left">
          <button class="admin-btn save" @click="handleSave">
            <Check :size="20" />
          </button>
          <button class="admin-btn restore" @click="handleRestore">
            <Restore :size="20" />
          </button>
        </div>
        <button class="admin-btn delete" @click="handleDelete">
          <Trash2 :size="20" />
        </button>
      </div>
    </div>

    <!-- Marker -->
    <div v-if="isMarker" class="content-details">
      <div class="group">
        <div class="group-title">Navn</div>
        <InputText
          id="marker-name"
          label="Navn"
          v-model="(localItem as Marker).name"
          multiline
        />
      </div>

      <div class="group">
        <div class="group-title">Beskrivelse</div>
        <InputText
          id="marker-description"
          label="Beskrivelse"
          v-model="(localItem as Marker).description"
          multiline
        />
      </div>

      <div class="group">
        <div class="group-title">Kategori</div>
        <InputSelector
          id="marker-category"
          label="Kategori"
          v-model="(localItem as Marker).category"
          :options="markerCategoryOptions"
          :disabled="isRestrictedMarker"
        />
      </div>

      <div class="group">
        <div class="group-title">Posisjon</div>
          <div class="group-coordinates">
          <InputText
            id="marker-latitude"
            label="Latitude"
            type="number"
            v-model.number="(localItem as Marker).latitude"
          />
          <InputText
            id="marker-longitude"
            label="Longitude"
            type="number"
            v-model.number="(localItem as Marker).longitude"
          />
        </div>
      </div>
    </div>

    <!-- EVENT -->
    <!-- EVENT CATEGORY-->
    <div v-if="isEvent" class="content-details">
      <div class="group">
        <div class="group-title">Tittel</div>
        <InputSelector
          id="event-title"
          label="Tittel"
          v-model="(localItem as Event).eventCategory"
          :options="eventCategoryOptions"
        />
      </div>

      <!-- EVENT CRISIS LEVEL -->
      <div class="crisis-levels">
        <div class="group-title">Krisenivå</div>
        <div class="crisis-level-list">
          <div
            v-for="{ level, color } in CRISIS_LEVEL_LIST"
            :key="level"
            class="crisis-level"
            :class="{ 'active-crisis-level': isActiveLevel(level) }"
            :style="{ backgroundColor: color }"
            @click="toggleCrisisLevel(level)"
            :aria-label="`Select ${level} crisis level`"
          >
            {{ level }}
          </div>
        </div>
      </div>

      <!-- EVENT DESCRIPTION -->
      <div class="group">
        <div class="group-title">Beskrivelse</div>
        <InputText
          id="event-description"
          label="Beskrivelse"
          v-model="(localItem as Event).description"
          multiline
        />
      </div>

      <!-- EVENT TIME -->
      <div class="group">
        <div class="group-title">Tid</div>
          <label>Starttid</label>
          <VueDatePicker
            v-model="startDate"
            teleport="body"
            enable-time-picker
            locale="nb"
            :min-date="startDate || undefined"
            :format="'dd.MM.yyyy HH:mm'"
            :clearable="false"
            :month-change-on-scroll="false"
            :auto-apply="true"
            :state="true"
          />
          <label>Sluttid</label>
          <VueDatePicker
            v-model="endDate"
            teleport="body"
            enable-time-picker
            locale="nb"
            :min-date="startDate || undefined"
            :format="'dd.MM.yyyy HH:mm'"
            :clearable="false"
            :month-change-on-scroll="false"
            :auto-apply="true"
            :state="true"
          />
      </div>

      <!-- EVENT POSITION -->
      <div class="group">
        <div class="group-title">Posisjon</div>
          <div class="group-coordinates">
          <InputText
            id="event-latitude"
            label="Latitude"
            type="number"
            v-model.number="(localItem as Event).latitude"
          />
          <InputText
            id="event-longitude"
            label="Longitude"
            type="number"
            v-model.number="(localItem as Event).longitude"
          />
        </div>
      </div>

      <!-- EVENT RADIUS -->
      <div class="group">
        <div class="group-title">Radius</div>
        <InputText
          id="event-radius"
          label="Radius"
          type="number"
          v-model="(localItem as Event).radius"
        />
      </div>
    </div>
  </div>
</template>


<style scoped>
.container {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  background: var(--color-heading);
  color: var(--color-header-text);
  border-radius: 10px;
  width: 50%;
  height: fit-content;
  max-height: 100%;
}

.group {
  margin-top: 1.5rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 20px;
  color: var(--color-header-text);
}

.group-title::before,
.group-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: var(--color-orange);
}

.group.admin {
  margin-top: 0rem;
  width: 100%;
}

.admin-btn-group {
  display: flex;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 10px dotted var(--color-orange);
}

.admin-btn-left {
  display: flex;
  gap: 1rem;
}

.admin-btn {
  all: unset;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-orange);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.admin-btn.delete {
  background: rgb(189, 0, 0);
}

.admin-btn.save {
  background: rgb(0, 189, 0);
}

.admin-btn.restore {
  background: rgb(208, 163, 0);
}

.group-coordinates {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1rem;
}

.vue-datepicker {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.crisis-levels {
  margin-top: 1rem;
  width: 100%;
}

.crisis-level-list {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
}

.crisis-level {
  width: 100%;
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  color: var(--color-header-text);
  font-size: 15px;
  border-radius: 5px;
  text-align: center;
  transition: border 0.3s ease;
  border: 2px solid transparent;
}

.active-crisis-level {
  border: 2px dashed white;
  box-shadow: 0 0 20px white;
}


</style>
