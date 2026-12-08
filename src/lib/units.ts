import { BUILDINGS, POSITIONS } from "../data/site";
import { longDate, parseDay } from "./format";
import type { MoveWindow, OpenUnit, PlanLetter, Unit } from "./types";

/**
 * Expand the list of open homes into all 204 units.
 * Floor rule (to confirm on site): the lower half of each building's unit numbers is Floor 1.
 */
export function buildUnits(open: readonly OpenUnit[]): Unit[] {
  const byNumber = new Map(open.map((o) => [o.number, o]));
  const units: Unit[] = [];
  let number = 1;
  for (const [building, plan, count] of BUILDINGS) {
    const half = Math.ceil(count / 2);
    for (let i = 0; i < count; i += 1, number += 1) {
      const o = byNumber.get(number);
      units.push({
        number,
        building,
        plan,
        floor: i < half ? 1 : 2,
        status: o ? o.status : "unavailable",
        expected: o?.expected,
        source: o?.source,
      });
    }
  }
  return units;
}

export const isOpen = (u: Unit): boolean => u.status !== "unavailable";

const startOfDay = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);

export function daysUntil(day: string, today: Date): number {
  return Math.round((parseDay(day).getTime() - startOfDay(today).getTime()) / 864e5);
}

export function windowOf(u: Unit, today: Date): MoveWindow | null {
  if (u.status === "available") return "now";
  if (u.status !== "soon") return null;
  if (!u.expected) return "tbd";
  const days = daysUntil(u.expected, today);
  return days <= 30 ? "30" : days <= 60 ? "60" : "tbd";
}

export const WINDOW_LABEL: Record<MoveWindow, string> = {
  now: "Ready now",
  "30": "Within 30 days",
  "60": "31 to 60 days",
  tbd: "Soon, date to confirm",
};

export function whenText(u: Unit, today: Date): string {
  if (u.status === "available") return "Ready now. Book a visit or apply.";
  if (u.status !== "soon") return "Not available right now.";
  if (!u.expected) return "The current resident has given notice. Leasing confirms the move-in date.";
  const days = daysUntil(u.expected, today);
  const src = u.source === "notice" ? "expected move-out" : "lease end";
  return days < 0
    ? `The ${src} was ${longDate(u.expected)}. It could open any day. Leasing confirms the date.`
    : `Expected around ${longDate(u.expected)} (${src}, about ${days} days). Leasing confirms the date.`;
}

/** Which way a home's windows face. Indicative until the site plan is confirmed. */
export function facingOf(u: Unit): readonly string[] {
  const pos = POSITIONS.find((p) => p[0] === u.building);
  return pos && pos[3] === "v" ? ["east", "west"] : ["north", "south"];
}

export function countByWindow(units: readonly Unit[], today: Date): Record<MoveWindow, number> {
  const counts: Record<MoveWindow, number> = { now: 0, "30": 0, "60": 0, tbd: 0 };
  for (const u of units) {
    const w = windowOf(u, today);
    if (w) counts[w] += 1;
  }
  return counts;
}

export const openForPlan = (units: readonly Unit[], plan: PlanLetter): Unit[] =>
  units.filter((u) => u.plan === plan && isOpen(u));

export const buildingsForPlan = (plan: PlanLetter): number[] =>
  BUILDINGS.filter((b) => b[1] === plan).map((b) => b[0]);

export const homesForPlan = (plan: PlanLetter): number =>
  BUILDINGS.reduce((sum, b) => sum + (b[1] === plan ? b[2] : 0), 0);

/** Ready homes first, then by unit number. */
export const sortOpen = (units: readonly Unit[]): Unit[] =>
  units.filter(isOpen).sort((a, b) => Number(a.status !== "available") - Number(b.status !== "available") || a.number - b.number);
