import type { MarkerDto } from "./MarkerDto";

export interface HouseholdDto {
  name: string,
  inviteCode?: string,
  meetingPoint?: MarkerDto,
  location?: MarkerDto,
}
