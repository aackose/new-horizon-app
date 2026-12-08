import { SEED_AVAILABILITY } from "../data/availability.seed";
import type { Availability, OpenUnit } from "./types";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Validate one record from the backend. Anything malformed is dropped rather than trusted. */
function parseOpenUnit(value: unknown): OpenUnit | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;
  const number = Number(v.number);
  if (!Number.isInteger(number) || number < 1 || number > 204) return null;
  if (v.status !== "available" && v.status !== "soon") return null;
  const unit: OpenUnit = { number, status: v.status };
  if (typeof v.expected === "string" && DAY.test(v.expected)) unit.expected = v.expected;
  if (v.source === "notice" || v.source === "lease-end") unit.source = v.source;
  return unit;
}

export function parseAvailability(payload: unknown): Availability | null {
  if (typeof payload !== "object" || payload === null) return null;
  const p = payload as Record<string, unknown>;
  if (!Array.isArray(p.open)) return null;
  const open = p.open.map(parseOpenUnit).filter((u): u is OpenUnit => u !== null);
  const updatedAt = typeof p.updatedAt === "string" && !Number.isNaN(Date.parse(p.updatedAt)) ? p.updatedAt : new Date().toISOString();
  return { open, updatedAt, source: "api" };
}

/**
 * Availability for server components and the /api/availability route.
 * Reads AVAILABILITY_API_URL when set and falls back to the seed data if the
 * backend is missing, slow, or returns something unexpected.
 */
export async function getAvailability(): Promise<Availability> {
  const url = process.env.AVAILABILITY_API_URL;
  if (!url) return SEED_AVAILABILITY;
  try {
    const token = process.env.AVAILABILITY_API_TOKEN;
    const res = await fetch(url, {
      headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Availability API responded ${res.status}`);
    const parsed = parseAvailability(await res.json());
    if (!parsed) throw new Error("Availability API returned an unexpected shape");
    return parsed;
  } catch (error) {
    console.error("[availability] falling back to seed data:", error);
    return SEED_AVAILABILITY;
  }
}
