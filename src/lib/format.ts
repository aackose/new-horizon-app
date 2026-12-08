import type { Plan } from "./types";

export const money = (n: number): string => `$${n.toLocaleString("en-US")}`;

export const plural = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

export const planSpec = (p: Plan): string =>
  `${plural(p.beds, "bed")} · ${plural(p.baths, "bath")} · ${p.sqft.toLocaleString("en-US")} sq ft`;

/** Parse YYYY-MM-DD as a local date so it does not shift across time zones. */
export const parseDay = (day: string): Date => new Date(`${day}T12:00:00`);

export const shortDate = (day: string): string =>
  parseDay(day).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const longDate = (day: string): string =>
  parseDay(day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const isoDay = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
