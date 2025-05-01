import { ref } from 'vue'
import type { Event } from '@/types/Event.ts'
import type { UpdateEventDto } from '@/types/dto/UpdateEventDto.ts'
import { apiClient } from '@/api/apiClient.ts'
import type { AxiosResponse } from 'axios'
import type { EventDto } from '@/types/dto/EventDto.ts'
import { publishMessage, wsAuthClientSubscriptions } from '@/api/ws/WsAuthClient.ts'

export const events = ref<Event[]>([])

export function subscribeToEvents() {
  wsAuthClientSubscriptions.subscribeToTopic('/topic/events', (message) => {
    const messageEvent: UpdateEventDto = JSON.parse(message.body)
    if (!messageEvent) {
      console.error('Invalid event data:', message.body)
      return
    }
    const eventDto = messageEvent.eventDto
    const newEvent: Event = {
      eventId: eventDto.id,
      description: eventDto.description,
      eventType: eventDto.eventCategory,
      latitude: eventDto.latitude,
      longitude: eventDto.longitude,
      radius: eventDto.radius,
      crisisLevel: eventDto.crisisLevel,
      startTime: new Date(eventDto.startTime),
      endTime: new Date(eventDto.endTime),
    }
    if (messageEvent.eventOperation === ' CREATE') {
      events.value.push(newEvent)
    } else if (messageEvent.eventOperation === 'DELETE') {
      const index = events.value.findIndex((event) => event.eventId === newEvent.eventId)
      if (index !== -1) {
        events.value.splice(index, 1)
      } else {
        console.error('Event not found for deletion:', newEvent.eventId)
      }
    } else if (messageEvent.eventOperation === 'UPDATE') {
      const index = events.value.findIndex((event) => event.eventId === newEvent.eventId)
      if (index !== -1) {
        events.value[index] = newEvent
      } else {
        console.error('Event not found for update:', newEvent.eventId)
      }
    }
  }, {'Authorization': sessionStorage.getItem('jwt') ?? ''})
}

export async function getAllEvents() {
  try {
    const response: AxiosResponse<EventDto[]> = await apiClient.get('/event/get-all')
    events.value = response.data.map((eventDto) => ({
      eventId: eventDto.id,
      description: eventDto.description,
      eventType: eventDto.eventCategory,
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

function publishEvent(event: Event, operation: 'CREATE' | 'UPDATE' | 'DELETE') {
  const eventDto: EventDto = {
    id: event.eventId,
    description: event.description,
    eventCategory: event.eventType,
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
