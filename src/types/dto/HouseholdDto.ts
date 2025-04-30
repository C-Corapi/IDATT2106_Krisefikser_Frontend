import type { MarkerDto } from "./MarkerDto.ts";

export interface HouseholdDto {
  id: number,
  adminId: number,
  name: string,
  inviteCode?: string,
  meetingPoint: MarkerDto,
  location: MarkerDto,
}
