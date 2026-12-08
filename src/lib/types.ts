export type PlanLetter = "A" | "B" | "C" | "D";
export type UnitStatus = "available" | "soon" | "unavailable";
/** When a home can be moved into, relative to today. */
export type MoveWindow = "now" | "30" | "60" | "tbd";
export type RoomKind = "living" | "kitchen" | "bed" | "bath" | "closet";

export interface Room {
  label: string;
  kind: RoomKind;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Photo {
  /** Path under the gallery root, e.g. "amenities/012A2158.jpg", or a file in `public/` starting with "/". */
  path: string;
  caption: string;
}

export interface Plan {
  slug: string;
  letter: PlanLetter;
  name: string;
  beds: number;
  baths: number;
  sqft: number;
  rent: number;
  summary: string;
  photos: Photo[];
  /** Illustrative room layout in feet. */
  rooms: Room[];
}

/** One open home as the availability API returns it. Units not listed are unavailable. */
export interface OpenUnit {
  number: number;
  status: "available" | "soon";
  /** Expected move-in date, YYYY-MM-DD. */
  expected?: string;
  /** Why the date is expected. */
  source?: "notice" | "lease-end";
}

export interface Unit {
  number: number;
  building: number;
  plan: PlanLetter;
  floor: 1 | 2;
  status: UnitStatus;
  expected?: string;
  source?: "notice" | "lease-end";
}

export interface Availability {
  open: OpenUnit[];
  /** ISO timestamp of the data. */
  updatedAt: string;
  source: "seed" | "api";
}

export interface MatchPrefs {
  when: "now" | "30" | "any";
  /** 0 means any. */
  beds: 0 | 1 | 2 | 3;
  /** Monthly budget with flat charges included. */
  budget: number;
  noStairs: boolean;
  topFloor: boolean;
  cool: boolean;
  bright: boolean;
  pet: boolean;
}

export interface Match {
  unit: Unit;
  score: number;
  reasons: string[];
  cost: number;
}

export interface VisitRequest {
  mode: "visit" | "waitlist";
  plan: string;
  unit?: number;
  kind?: "In person" | "Virtual";
  day: string;
  time?: string;
  name: string;
  phone: string;
  needs: string[];
}
