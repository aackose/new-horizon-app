import type { MoveWindow, Unit } from "./types";
import { isOpen, windowOf } from "./units";

export interface Filters {
  when: MoveWindow | null;
  beds: 1 | 2 | 3 | null;
  floor: 1 | 2 | null;
  /** Unit numbers from "Find my match". */
  picks: number[] | null;
}

export const EMPTY_FILTERS: Filters = { when: null, beds: null, floor: null, picks: null };

const WINDOWS: readonly string[] = ["now", "30", "60", "tbd"];

export function filtersFromParams(params: URLSearchParams): Filters {
  const when = params.get("when");
  const beds = Number(params.get("beds"));
  const floor = Number(params.get("floor"));
  const picks = (params.get("units") ?? "")
    .split(",")
    .map(Number)
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 204);
  return {
    when: when && WINDOWS.includes(when) ? (when as MoveWindow) : null,
    beds: beds === 1 || beds === 2 || beds === 3 ? beds : null,
    floor: floor === 1 || floor === 2 ? floor : null,
    picks: picks.length ? picks : null,
  };
}

export function filtersToQuery(f: Filters, extra: Record<string, string | number | null> = {}): string {
  const q = new URLSearchParams();
  if (f.when) q.set("when", f.when);
  if (f.beds) q.set("beds", String(f.beds));
  if (f.floor) q.set("floor", String(f.floor));
  if (f.picks?.length) q.set("units", f.picks.join(","));
  for (const [key, value] of Object.entries(extra)) if (value !== null && value !== "") q.set(key, String(value));
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function matchesFilters(u: Unit, f: Filters, bedsOf: (u: Unit) => number, today: Date): boolean {
  if (f.picks && !f.picks.includes(u.number)) return false;
  if (f.when && windowOf(u, today) !== f.when) return false;
  if (f.beds && bedsOf(u) !== f.beds) return false;
  if (f.floor && u.floor !== f.floor) return false;
  return true;
}

export const shownUnits = (units: readonly Unit[], f: Filters, bedsOf: (u: Unit) => number, today: Date): Unit[] =>
  units
    .filter((u) => isOpen(u) && matchesFilters(u, f, bedsOf, today))
    .sort((a, b) => Number(a.status !== "available") - Number(b.status !== "available") || a.number - b.number);
