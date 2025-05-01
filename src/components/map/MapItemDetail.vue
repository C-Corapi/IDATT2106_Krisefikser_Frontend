<script setup lang="ts">
import { defineProps, defineEmits, watch, ref } from 'vue';
import type { MarkerDto as Marker } from '@/types/dto/MarkerDto';
import { MARKER_CATEGORIES } from '@/types/dto/MarkerDto';
import type { MarkerCategory } from '@/types/dto/MarkerDto';
import type { EventDTO as Event } from '@/types/dto/EventDTO';
import { EVENT_TYPES } from '@/types/dto/EventDTO';
import type { EventTypes } from '@/types/dto/EventDTO';
import { CRISIS_LEVEL_LIST } from '@/components/map/useMapIcons';
import { Pencil, X, Trash2, Check } from 'lucide-vue-next';
import { RotateCcw as Restore } from 'lucide-vue-next';
import MapInput from '@/components/common/InputText.vue';
import MapInputSelector from '@/components/common/InputSelect.vue';
import InputTime from '@/components/common/InputTime.vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import { nb } from 'date-fns/locale';
import '@vuepic/vue-datepicker/dist/main.css'

const props = defineProps<{
  selectedItem: Marker | Event | null;
  selectedType: 'marker' | 'event' | null; // TODO: REMOVABLE?
  isAdmin: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'edit-marker', marker: Marker): void;
  (e: 'edit-event', event: Event): void;
  (e: 'delete-marker', marker: Marker): void;
  (e: 'delete-event', event: Event): void;
}>();

function isActiveLevel(level: string): boolean {
  const item = editMode.value ? (localItem.value as Event) : (props.selectedItem as Event);
  return props.selectedType === 'event' && item?.crisisLevel === level;
}

function formatDateTime(value: string | number | Date): string {
  const date = new Date(value);

  const time = date.toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const dateString = date.toLocaleDateString('nb-NO', {
    weekday: 'long',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  });

  return `${dateString}, klokken ${time}`;
}
// ADMIN EDITING
const editMode = ref(true); // SET TO FALSE
const localItem = ref<Marker | Event | null>(null);

const markerCategoryOptions = Object.entries(MARKER_CATEGORIES).map(([value, label]) => ({
  value: value as MarkerCategory,
  label
}));

// SEE IF SAVE/DELETE/RESTORE BUTTONS CAN BE CONSOLIDATED

function saveMarker() {
  // backend logic to save marker
  // update view ? Perhaps done automatically by sockets
}

function restoreMarker() {
  // logic to reset fields to original values
}

function saveEvent() {
  // backend logic to save event
  // update view ? Perhaps done automatically by sockets
}

function deleteEvent() {
  // backend logic to delete event
  // update view ? Perhaps done automatically by sockets
}

const startDate = ref<Date | null>(null);
const endDate = ref<Date | null>(null);


// WATCHERS FOR LOCAL ITEM
watch(
  () => localItem.value,
  (val) => {
    if (props.selectedType === 'event' && val) {
      const event = val as Event;
      startDate.value = new Date(event.startTime);
      endDate.value = new Date(event.endTime);
    }
  },
  { immediate: true }
);

watch(() => props.selectedItem, (newVal) => {
  localItem.value = newVal ? JSON.parse(JSON.stringify(newVal)) : null;
  editMode.value = false;
});

</script>

<template>
  <div v-if="selectedItem" class="container" @click.self="emit('close')">
    <div class="content">

      <!-- MARKER -->
      <template v-if="selectedType === 'marker'">
        <!-- ADMIN BUTTONS -->
        <div v-if="isAdmin" class="group admin">
          <div class="group-title admin">ADMIN</div>
          <div class="admin-btn-group">
            <div class="admin-btn-left">
              <button
                v-if="!editMode"
                class="admin-btn"
                @click="editMode = true"
                >
                <Pencil :size="20" />
              </button>
              <button
                v-if="editMode"
                class="admin-btn save"
                @click="saveMarker(), editMode = false"
                >
                <Check :size="20" />
              </button>
              <button
                v-if="editMode"
                class="admin-btn restore"
                @click=restoreMarker()
                >
                <Restore :size="20" />
              </button>
            </div>
            <button
              class="admin-btn delete"
              @click="emit('delete-event', selectedItem as Event), editMode = true"
              >
              <Trash2 :size="20" />
            </button>
          </div>
        </div>

        <!-- MARKER TITLE -->
        <template v-if="editMode">
          <MapInput
            id="event-title"
            label="Navn"
            v-model="(localItem as Marker).name"
            multiline
          />
        </template>
        <template v-else>
          <h2 class="content-title">{{ (selectedItem as Marker).name }}</h2>
        </template>

        <div class="content-details">

          <!-- MARKER DESCRIPTION -->
          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <template v-if="editMode">
              <MapInput
                id="marker-description"
                label="Beskrivelse"
                v-model="(localItem as Marker).description"
                multiline
              />
            </template>
            <template v-else>
              <p>{{ (selectedItem as Marker).description }}</p>
            </template>
          </div>

          <!-- MARKER CATEGORY -->
          <div class="group">
            <div class="group-title">Kategori</div>
            <template v-if="editMode">
              <MapInputSelector
                id="marker-category"
                label="Kategori"
                v-model="(localItem as Marker).category"
                :options="markerCategoryOptions"
              />
            </template>
            <template v-else>
              <p>{{ (selectedItem as Marker).description }}</p>
            </template>
          </div>

          <!-- MARKER COORDINATES -->
          <div class="group">
            <div class="group-title">Posisjon</div>
            <template v-if="editMode">
              <div class="group-coordinates">
                <MapInput
                  id="marker-latitude"
                  label="Latitude"
                  v-model="(localItem as Marker).latitude"
                  type="number"
                />
                <MapInput
                  id="marker-longitude"
                  label="Longitude"
                  v-model="(localItem as Marker).longitude"
                  type="number"
                />
              </div>
            </template>
            <template v-else>
              <div class="group-coordinates">
                <p><strong>Lat:</strong> {{ (selectedItem as Marker).latitude }}</p>
                <p><strong>Lon:</strong> {{ (selectedItem as Marker).longitude }}</p>
              </div>
            </template>
          </div>
        </div>
      </template>

      <!-- EVENT -->
      <template v-else-if="selectedType === 'event'">

          <!-- ADMIN BUTTONS -->
          <div v-if="isAdmin" class="group admin">
            <div class="group-title admin">ADMIN</div>
            <div class="admin-btn-group">
              <button
                v-if="!editMode"
                class="admin-btn"
                @click="editMode = true"
              >
                <Pencil :size="20" />
              </button>
              <button
                v-if="editMode"
                class="admin-btn save"
                @click="saveEvent(), editMode = false"
              >
                <Check :size="20" />
              </button>
              <button
                class="admin-btn delete"
                @click="deleteEvent()"
              >
                <Trash2 :size="20" />
              </button>
            </div>
          </div>

          <!-- EVENT TITLE -->
          <template v-if="editMode">
            <MapInput
              id="event-title"
              label="Tittel"
              v-model="(localItem as Event).eventType"
              multiline
            />
          </template>
          <template v-else>
            <h2 class="content-title">{{ (selectedItem as Event).eventType }}</h2>
          </template>

          <div class="content-details">

          <!-- EVENT CRISIS LEVEL -->
          <div class="crisis-levels">
            <div class="group-title">Krisenivå</div>
            <div class="crisis-level-list">
              <div
                v-for="{ level, color } in CRISIS_LEVEL_LIST"
                :key="level"
                class="crisis-level"
                :class="{ 'active-crisis-level': isActiveLevel(level) }"
                :style="{ backgroundColor: color, cursor: editMode ? 'pointer' : 'default' }"
                @click="editMode ? (localItem as Event).crisisLevel = level as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' : null"
              >
                {{ level }}
              </div>
            </div>
          </div>

          <!-- EVENT DESCRIPTION -->
          <div class="group">
            <div class="group-title">Beskrivelse</div>
            <template v-if="editMode">
              <MapInput
                id="event-description"
                label="Beskrivelse"
                v-model="(localItem as Event).description"
                multiline
              />
            </template>
            <template v-else>
              <p>{{ (selectedItem as Event).description }}</p>
            </template>
          </div>

          <!-- EVENT TIME -->
          <div class="group">
            <div class="group-title">Tid</div>
            <template v-if="editMode">
              <div class="vue-datepicker">
                <label>Starttid</label>
                <VueDatePicker
                  v-model="startDate"
                  enable-time-picker
                  teleport="body"
                  locale="nb"
                  :min-date="new Date()"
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
                  :min-date="startDate"
                  :format="'dd.MM.yyyy HH:mm'"
                  :clearable="false"
                  :month-change-on-scroll="false"
                  :auto-apply="true"
                  :state="true"
                />
              </div>
            </template>
            <template v-else>
              <p><strong>Startet:</strong> {{ formatDateTime((selectedItem as Event).startTime) }}</p>
              <p><strong>Ferdig:</strong> {{ formatDateTime((selectedItem as Event).endTime) }}</p>
            </template>
          </div>


          <!-- EVENT COORDINATES & RADIUS-->
          <div class="group">
            <div class="group-title">Posisjon</div>
            <template v-if="editMode">
              <div class="group-coordinates">
                <MapInput
                  id="event-latitude"
                  label="Latitude"
                  v-model="(localItem as Event).latitude"
                  type="number"
                />
                <MapInput
                  id="event-longitude"
                  label="Longitude"
                  v-model="(selectedItem as Event).longitude"
                  type="number"
                />
              </div>
            </template>
            <template v-else>
              <div class="group-coordinates">
                <p><strong>Lat:</strong> {{ (selectedItem as Event).latitude }}</p>
                <p><strong>Lon:</strong> {{ (selectedItem as Event).longitude }}</p>
              </div>
            </template>
          </div>
        </div>
      </template>
      <button class="close-button" @click="emit('close')">
        <X :size="20"  />
      </button>
    </div>
  </div>
</template>

<style scoped>
.container {
  position: absolute;
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* IMPORTANT! Ensures container is above other elements */
  backdrop-filter: blur(2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  overflow-y: auto;
}

.vue-datepicker {
  display: flex;
  flex-direction: column;
  font-family: inherit;
  gap: 1rem;
}

.vue-datepicker .dp__menu {
  max-height: 300px !important;  /* Set your desired width */
  max-width: 300px !important; /* Set your desired height */
}

.vue-datepicker ::v-deep(.dp__menu) {
  --dp-menu-min-width: 300px;
  --dp-cell-size: 30px;
  --dp-font-size: 0.9rem;
  --dp-month-year-row-height: 30px;
  --dp-button-height: 30px;
  max-height: 300px;
  overflow-y: auto;
}

.content {
  position: relative;
  min-width: 300px;
  max-height: 80%;
  overflow-y: auto;
  padding: 1rem;
  border-radius: 10px;
  background: var(--color-heading);
  color: white;
}

.content-title {
  font-size: 2.5rem;
  color: white;
  padding-right: 3rem;
}

.content-details p {
  font-size: 17px;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 15px;
  background: var(--color-blue);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ffffff;
  margin-top: 0px;
}

.group {
  margin-top: 1.5rem;
}

.group-coordinates {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 20px;
  color: white;
}

.group-title::before,
.group-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background-color: var(--color-orange);
}

.group-title.admin::before,
.group-title.admin::after {
  height: 5px;
  border-top: 10px dotted var(--color-orange); /* Makes the line dotted */
  background-color: transparent; /* Ensures the background doesn't overlap the dotted border */
}

.group.admin {
  padding-top: 1rem;
  padding-bottom: 2rem;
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
  display: flex;
  align-items: center;
  background: var(--color-orange);
  border: 1px solid #ffffff;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  justify-content: center;
  margin-top: 0px;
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
  width: 100px;
  width: 100%;
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  color: white;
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

