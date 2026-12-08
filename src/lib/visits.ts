import { planBySlug } from "../data/plans";
import type { VisitRequest } from "./types";

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^(1[0-2]|[1-9]):00 (AM|PM)$/;

const clean = (value: unknown, max: number): string =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

/** Validate and normalise a visit or waitlist request. Returns an error message or the clean request. */
export type VisitField = "mode" | "plan" | "name" | "phone" | "day" | "time";

export function parseVisitRequest(body: unknown): { ok: true; value: VisitRequest } | { ok: false; error: string; field?: VisitField } {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;

  const mode = b.mode === "waitlist" ? "waitlist" : b.mode === "visit" ? "visit" : null;
  if (!mode) return { ok: false, error: "Choose a visit or the waitlist.", field: "mode" };

  const plan = clean(b.plan, 40);
  if (!planBySlug(plan)) return { ok: false, error: "Choose a floor plan.", field: "plan" };

  const name = clean(b.name, 80);
  if (name.length < 2) return { ok: false, error: "Add your name.", field: "name" };

  const phone = clean(b.phone, 30);
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return { ok: false, error: "Add a phone number with at least 10 digits.", field: "phone" };

  const day = clean(b.day, 10);
  if (!DAY.test(day) || Number.isNaN(Date.parse(day))) return { ok: false, error: mode === "visit" ? "Pick a day." : "Add a move-in date.", field: "day" };

  const value: VisitRequest = { mode, plan, name, phone, day, needs: [] };

  if (mode === "visit") {
    const time = clean(b.time, 10);
    if (!TIME.test(time)) return { ok: false, error: "Pick a time.", field: "time" };
    value.time = time;
    value.kind = b.kind === "Virtual" ? "Virtual" : "In person";
  }

  const unit = Number(b.unit);
  if (Number.isInteger(unit) && unit >= 1 && unit <= 204) value.unit = unit;

  if (Array.isArray(b.needs)) value.needs = b.needs.map((n) => clean(n, 60)).filter(Boolean).slice(0, 6);

  return { ok: true, value };
}
