import { ref } from 'vue'
import type { Event } from '@/types/Event.ts'
import type { EventCategories, CrisisLevels } from '@/types/Event.ts'
import type { UpdateEventDto } from '@/types/dto/UpdateEventDto.ts'
import { apiClient } from '@/api/client/apiClient'
import type { AxiosResponse } from 'axios'
import type { EventDto } from '@/types/dto/EventDto.ts'
import { wsClientSubscriptions, publishMessage } from '@/api/client/wsClient'

export const events = ref<Event[]>([])

export function subscribeToEvents() {
  wsClientSubscriptions.subscribeToTopic('/topic/events', (message) => {
    const messageEvent: UpdateEventDto = JSON.parse(message.body)
    if (!messageEvent) {
      console.error('Invalid event data:', message.body)
      return
    }
    const eventDto = messageEvent.eventDto
    const newEvent: Event = {
      id: eventDto.id ?? -1, // Fallback to -1 if id is undefined
      description: eventDto.description,
      eventCategory: eventDto.eventCategory as EventCategories,
      latitude: eventDto.latitude,
      longitude: eventDto.longitude,
      radius: eventDto.radius,
      crisisLevel: eventDto.crisisLevel as CrisisLevels,
      startTime: new Date(eventDto.startTime),
      endTime: new Date(eventDto.endTime),
    }
    if (messageEvent.eventOperation === 'CREATE') {
      events.value.push(newEvent)
    } else if (messageEvent.eventOperation === 'DELETE') {
      const index = events.value.findIndex((event: Event) => event.id === newEvent.id)
      if (index !== -1) {
        events.value.splice(index, 1)
      } else {
        console.error('Event not found for deletion:', newEvent.id)
      }
    } else if (messageEvent.eventOperation === 'UPDATE') {
      const index = events.value.findIndex((event: Event) => event.id === newEvent.id)
      if (index !== -1) {
        events.value[index] = newEvent
      } else {
        console.error('Event not found for update:', newEvent.id)
      }
    }
  })
}

export async function getAllEvents() {
  try {
    const response: AxiosResponse<Event[]> = await apiClient.get('/event/get-all')
    events.value = response.data.map((eventDto) => ({
      id: eventDto.id,
      description: eventDto.description,
      eventCategory: eventDto.eventCategory,
      latitude: eventDto.latitude,
      longitude: eventDto.longitude,
      radius: eventDto.radius,
      crisisLevel: eventDto.crisisLevel,
      startTime: new Date(eventDto.startTime),
      endTime: new Date(eventDto.endTime),
    }))
  } catch (error) {
    console.error('Error fetching events:', error)
  }
}

export function publishEvent(event: Event, operation: 'CREATE' | 'UPDATE' | 'DELETE') {
  const eventDto: EventDto = {
    id: event.id,
    description: event.description,
    eventCategory: event.eventCategory,
    latitude: event.latitude,
    longitude: event.longitude,
    radius: event.radius,
    crisisLevel: event.crisisLevel,
    startTime: event.startTime,
    endTime: event.endTime,
  }
  const updateEventDto: UpdateEventDto = {
    eventDto,
    eventOperation: operation,
  }
  publishMessage('/app/admin/events', JSON.stringify(updateEventDto))
}

export function updateEvent(event: Event) {
  publishEvent(event, 'UPDATE')
}

export function createEvent(event: Event) {
  publishEvent(event, 'CREATE')
}

export function deleteEvent(event: Event) {
  publishEvent(event, 'DELETE')
}
