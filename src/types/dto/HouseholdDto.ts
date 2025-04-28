import type { MarkerDto } from "./MarkerDto.ts";

export interface HouseholdDto {
  name: string,
  inviteCode?: string,
  meetingPoint: MarkerDto,
  location: MarkerDto,
}
