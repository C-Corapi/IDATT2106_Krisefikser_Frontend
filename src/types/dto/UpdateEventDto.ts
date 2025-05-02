import type { EventDto } from '@/types/dto/EventDto.ts'

export interface UpdateEventDto {
  eventOperation: string;
  eventDto: EventDto
}
