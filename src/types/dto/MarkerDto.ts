export type MarkerCategory =
  | "HJEM"
  | "MØTESTED"
  | "SYKEHUS"
  | "TILFLUKSROM"
  | "BRANNSTASJON"
  | "HJERTESTARTER"
  | "DRIVSTOFF"
  | "VANNSTASJON"
  | "MATSTASJON"
  | "INFORMASJON"
  | "UTSTYRSSENTRAL";

export interface MarkerDto {
  id?: number;
  name: string;
  description: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  category: MarkerCategory;
}

export interface MarkerDisplayDTO {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: MarkerCategory;
}
