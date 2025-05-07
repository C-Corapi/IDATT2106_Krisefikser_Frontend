<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';
import { Trash2, Check, RotateCcw as Restore } from 'lucide-vue-next';
import '@vuepic/vue-datepicker/dist/main.css';

import type { Marker, MarkerCategory } from '@/types/Marker';
import { MARKER_CATEGORIES, createBlankMarker } from '@/types/Marker';
import { createMarker, updateMarker, deleteMarker } from '@/api/mapMarker';

import type { Event } from '@/types/Event';
import { createBlankEvent, EVENT_CATEGORIES } from '@/types/Event';
import { createEvent, updateEvent, deleteEvent } from '@/api/mapEvent';
import { CRISIS_LEVEL_LIST } from '@/components/map/useMapIcons';

import {
  validateText,
  validateLatitude,
  validateLongitude,
  validateRadius,
  validateStartTime,
  validateEndTime,
} from '@/util/mapValidation';
import AlertModal from '@/components/common/AlertModal.vue';
import FormInput from '@/components/common/FormInput.vue';
import FormSelect from '@/components/common/FormSelect.vue';
import FeedbackModal from '@/components/common/FeedbackModal.vue';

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
const localItem = ref<Marker | Event | null>(null);
const createMode = ref(false);
const editMode = ref(props.isEditing);
const errorMessage = ref('');
const isSubmitting = ref(false);
const showFeedbackModal = ref(false);
const showAlertModal = ref(false);

// Validation states
const isNameValid = ref(true); // For Marker only
const isDescriptionValid = ref(true);
const isLatValid = ref(true);
const isLonValid = ref(true);
const isRadiusValid = ref(true);
const isStartTimeValid = ref(true);
const isEndTimeValid = ref(true);

// Validation messages
const nameError = ref('');
const descriptionError = ref('');
const latError = ref('');
const lonError = ref('');
const radiusError = ref('');
const startTimeError = ref('');
const endTimeError = ref('');
const feedbackType = ref<'error' | 'success'>('error');
const successMessage = ref('');

// =============================
// COMPUTED
// =============================
const isMarker = computed(() => isMarkerType(localItem.value));
const isEvent = computed(() => isEventType(localItem.value));

const EXCLUDED_MARKER_CATEGORIES: MarkerCategory[] = ['HJEM', 'MØTESTED', 'PERSON'];

const markerCategoryOptions = Object.entries(MARKER_CATEGORIES)
  .filter(([key]) => !EXCLUDED_MARKER_CATEGORIES.includes(key as MarkerCategory))
  .map(([key, value]) => ({
    value: key,
    text: value,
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
  text: label,
}));

const canSave = computed(() => {
  if (isEvent.value) {
    return (
      isDescriptionValid.value &&
      isLatValid.value &&
      isLonValid.value &&
      isRadiusValid.value &&
      isStartTimeValid.value &&
      isEndTimeValid.value
    );
  }
  return isNameValid.value && isDescriptionValid.value && isLatValid.value && isLonValid.value;
});

const openAlertModal = () => {
  showAlertModal.value = true;
}

const closeAlertModal = () => {
  showAlertModal.value = false;
}

const confirmDelete = async () => {
  showAlertModal.value = false;
  await handleDelete();
};

// =============================
// WATCHERS
// =============================
watch(
  () => props.isEditing,
  (newVal) => {
    editMode.value = newVal;
  }
);

watch(
  () => props.selectedItem,
  (val) => {
    localItem.value = val ? JSON.parse(JSON.stringify(val)) : null;
    backup.value = val ? JSON.parse(JSON.stringify(val)) : null;
    if (val && isEventType(val)) {
      startDate.value = new Date(val.startTime);
      endDate.value = new Date(val.endTime);
    } else {
      startDate.value = null;
      endDate.value = null;
    }
    editMode.value = false;
    validateAll();
  },
  { immediate: true, deep: true }
);

watch(
  () => [props.createMarker, props.createEvent],
  ([createMarker, createEvent]) => {
    if (createMarker) {
      localItem.value = JSON.parse(JSON.stringify(createBlankMarker()));
      createMode.value = true;
      editMode.value = true; // Enable editing for new marker
      startDate.value = null;
      endDate.value = null;
    } else if (createEvent) {
      localItem.value = JSON.parse(JSON.stringify(createBlankEvent()));
      createMode.value = true;
      editMode.value = true; // Enable editing for new event
      startDate.value = new Date();
      endDate.value = new Date();
    }
    validateAll();
  },
  { immediate: true }
);

watch(
  () => [
    localItem.value,
    startDate.value,
    endDate.value,
  ],
  () => {
    validateAll();
  },
  { deep: true }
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

function validateAll() {
  // Reset validation states
  isNameValid.value = true;
  isDescriptionValid.value = true;
  isLatValid.value = true;
  isLonValid.value = true;
  isRadiusValid.value = true;
  isStartTimeValid.value = true;
  isEndTimeValid.value = true;
  nameError.value = '';
  descriptionError.value = '';
  latError.value = '';
  lonError.value = '';
  radiusError.value = '';
  startTimeError.value = '';
  endTimeError.value = '';
  errorMessage.value = '';

  if (!localItem.value) {
    return;
  }

  // Validate common properties
  const descriptionResult = validateText(localItem.value.description, "Beskrivelse");
  const latResult = validateLatitude(localItem.value.latitude);
  const lonResult = validateLongitude(localItem.value.longitude);

  isDescriptionValid.value = descriptionResult.isValid;
  isLatValid.value = latResult.isValid;
  isLonValid.value = lonResult.isValid;
  descriptionError.value = descriptionResult.errorMessage;
  latError.value = latResult.errorMessage;
  lonError.value = lonResult.errorMessage;

  if (isMarker.value) {
    const marker = localItem.value as Marker;
    const nameResult = validateText(marker.name, "Navn");
    isNameValid.value = nameResult.isValid;
    nameError.value = nameResult.errorMessage;
  } else if (isEvent.value) {
    const event = localItem.value as Event;
    const radiusResult = validateRadius(event.radius);
    const startTimeResult = validateStartTime(startDate.value);
    const endTimeResult = validateEndTime(endDate.value, startDate.value);

    isRadiusValid.value = radiusResult.isValid;
    isStartTimeValid.value = startTimeResult.isValid;
    isEndTimeValid.value = endTimeResult.isValid;
    radiusError.value = radiusResult.errorMessage;
    startTimeError.value = startTimeResult.errorMessage;
    endTimeError.value = endTimeResult.errorMessage;
  }

  // Set global error message
  errorMessage.value = [
    nameError.value,
    descriptionError.value,
    latError.value,
    lonError.value,
    radiusError.value,
    startTimeError.value,
    endTimeError.value,
  ]
    .filter((msg) => msg)
    .join('. ');
}

async function handleSave() {
  if (!localItem.value) return;

  // Force the feedback modal to refresh
  showFeedbackModal.value = false;
  await nextTick(); // Ensure Vue processes the DOM update

  validateAll();
  if (!canSave.value) {
    errorMessage.value = errorMessage.value || 'Vennligst korriger feilene i skjemaet';
    feedbackType.value = 'error'; // Explicitly set to error
    showFeedbackModal.value = true;
    return;
  }

  isSubmitting.value = true;
  try {
    if (isEvent.value) {
      const event = localItem.value as Event;
      if (!startDate.value || !endDate.value) {
        errorMessage.value = 'Tid må være angitt';
        feedbackType.value = 'error';
        showFeedbackModal.value = true;
        return;
      }
      event.startTime = startDate.value;
      event.endTime = endDate.value;

      if (createMode.value) {
        await createEvent(event);
        successMessage.value = 'Lagret';
      } else {
        await updateEvent(event);
        emit('update', event);
        successMessage.value = 'Oppdatering vellykket';
      }
    } else if (isMarker.value) {
      if (createMode.value) {
        await createMarker(localItem.value as Marker);
        successMessage.value = 'Lagret, refresh nettside for å se';
      } else {
        await updateMarker(localItem.value as Marker);
        successMessage.value = 'Oppdatert, refresh nettside for å se';
      }
    }

    // Set feedback for success
    feedbackType.value = 'success'; // Set to success
    errorMessage.value = ''; // Clear error message
    showFeedbackModal.value = true; // Show the modal
    editMode.value = false;
    createMode.value = false;
    localItem.value = null;
  } catch (error: any) {
    errorMessage.value = 'Kunne ikke lagre: ' + (error.message || 'Ukjent feil');
    feedbackType.value = 'error'; // Set to error
    showFeedbackModal.value = true;
    console.error('Save failed:', error);
  } finally {
    isSubmitting.value = false;
  }
}

function handleRestore() {
  if (!backup.value) {
    errorMessage.value = 'Gjenoppretting feilet: Ingen kopi tilgjengelig';
    feedbackType.value = 'error';
    showFeedbackModal.value = true;
    console.warn('Restore failed: No backup available');
    return;
  }
  console.log('Restoring from backup:', backup.value);
  localItem.value = JSON.parse(JSON.stringify(backup.value));
  if (isEventType(backup.value)) {
    startDate.value = new Date(backup.value.startTime);
    endDate.value = new Date(backup.value.endTime);
  }
  errorMessage.value = '';
  successMessage.value = 'Gjennopprettet';
  feedbackType.value = 'success';
  showFeedbackModal.value = true;
}

function handleDelete() {
  if (!localItem.value) return;

  try {
    if (isEvent.value) {
      deleteEvent(localItem.value as Event);
    } else if (isMarker.value) {
      if (localItem.value.id !== undefined) {
        deleteMarker(localItem.value.id);
        console.log('Deleting marker with ID:', localItem.value.id);
        emit('close');
      } else {
        console.warn('Cannot delete marker: ID is undefined');
        errorMessage.value = 'Kunne ikke slette: Markør-ID er udefinert';
        feedbackType.value = 'error';
        showFeedbackModal.value = true;
        return;
      }
    }
    localItem.value = null;
    editMode.value = false;
    createMode.value = false;
    errorMessage.value = '';
    successMessage.value = 'Slettet';
    feedbackType.value = 'success';
    showFeedbackModal.value = true;
  } catch (error: any) {
    errorMessage.value = 'Kunne ikke slette: ' + (error.message || 'Ukjent feil');
    feedbackType.value = 'error';
    showFeedbackModal.value = true;
    console.error('Delete failed:', error);
  }
}
</script>

<template>
  <FeedbackModal
    v-if="showFeedbackModal"
    :message="feedbackType === 'error' ? errorMessage : successMessage"
    :type="feedbackType"
    @close="showFeedbackModal = false"
  />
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
        <button class="admin-btn delete" @click="openAlertModal">
          <Trash2 :size="20" />
        </button>
      </div>
    </div>

    <!-- MARKER -->
    <div v-if="isMarker" class="content-details">
      <div class="group">
        <div class="group-title">Navn</div>
        <FormInput
          id="marker-name"
          v-model="(localItem as Marker).name"
          :is-valid="isNameValid"
          class="form-input"
        />
      </div>

      <div class="group">
        <div class="group-title">Beskrivelse</div>
        <FormInput
          id="marker-description"
          v-model="(localItem as Marker).description"
          :is-valid="isDescriptionValid"
          class="form-input"
        />
      </div>

      <div class="group">
        <div class="group-title">Kategori</div>
        <FormSelect
          id="marker-category"
          v-model="(localItem as Marker).category"
          :options="markerCategoryOptions"
          :disabled="isRestrictedMarker"
          class="form-input"
        />
      </div>

      <div class="group">
        <div class="group-title">Posisjon</div>
          <div class="group coordinates">
          <FormInput
            id="marker-latitude"
            label="Latitude"
            type="number"
            v-model.number="(localItem as Marker).latitude"
            :is-valid="isLatValid"
            class="form-input"
          />
          <FormInput
            id="marker-longitude"
            label="Longitude"
            type="number"
            v-model.number="(localItem as Marker).longitude"
            :is-valid="isLonValid"
            class="form-input"
          />
        </div>
      </div>
    </div>

    <!-- EVENT -->
    <!-- EVENT CATEGORY-->
    <div v-if="isEvent" class="content-details">
      <div class="group">
        <div class="group-title">Tittel</div>
        <FormSelect
          id="event-title"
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
        <FormInput
          id="event-description"
          v-model="(localItem as Event).description"
        />
      </div>

      <!-- EVENT TIME -->
      <div class="group">
        <div class="group-title">Tid</div>
          <FormInput
            id="event-start-time"
            label="Start tid"
            type="datetime-local"
            model-value="startDate"
            :is-valid="isStartTimeValid"
            @update:model-value="(event) => startDate = event"
          />
          <FormInput
            id="event-end-time"
            label="Slutt tid"
            type="datetime-local"
            model-value="endDate"
            :is-valid="isEndTimeValid"
            @update:model-value="(event) => endDate = event"
          />
      </div>

      <!-- EVENT RADIUS -->
      <div class="group">
        <div class="group-title">Radius</div>
        <FormInput
          id="event-radius"
          type="number"
          :unit="'METER'"
          v-model="(localItem as Event).radius"
          :is-valid="isRadiusValid"
        />
      </div>

      <!-- EVENT POSITION -->
      <div class="group">
        <div class="group-title">Posisjon</div>
          <div class="group coordinates">
          <FormInput
            id="event-latitude"
            label="Latitude"
            type="number"
            v-model.number="(localItem as Event).latitude"
            :is-valid="isLatValid"
          />
          <FormInput
            id="event-longitude"
            label="Longitude"
            type="number"
            v-model.number="(localItem as Event).longitude"
            :is-valid="isLonValid"
          />
        </div>
      </div>
    </div>
  </div>
  <AlertModal
    v-if="showAlertModal"
    title="Bekreft sletting"
    description="Er du sikker på at du vil slette? Denne handlingen kan ikke angres."
    :confirmText="'Slett'"
    :closeText="'Avbryt'"
    :visible="showAlertModal"
    @close="closeAlertModal"
    @confirm="confirmDelete"
  />
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  background: var(--color-heading);
  color: var(--color-header-text);
  border-radius: 10px;
  width: fit-content;
  height: fit-content;
  max-height: 100%;
}

.form-input {
  padding: 0;
  margin: 0;
}

.group {
  margin-top: 1.5rem;
  padding-right: 0.75rem;
  width: fit-content;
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

.input {
  width: 80%;
}


</style>
