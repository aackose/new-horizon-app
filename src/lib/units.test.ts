import { describe, expect, it } from "vitest";
import { SEED_AVAILABILITY } from "../data/availability.seed";
import { parseAvailability } from "./availability";
import { DEFAULT_PREFS, rankUnits } from "./match";
import { buildUnits, countByWindow, windowOf } from "./units";

const today = new Date(2026, 11, 8);
const units = buildUnits(SEED_AVAILABILITY.open);

describe("buildUnits", () => {
  it("expands to all 204 homes with sequential numbers", () => {
    expect(units).toHaveLength(204);
    expect(units[0].number).toBe(1);
    expect(units[203].number).toBe(204);
  });

  it("places units in the right building, plan and floor", () => {
    const u68 = units[67];
    expect(u68).toMatchObject({ number: 68, building: 5, plan: "B", floor: 2, status: "available" });
    expect(units[102]).toMatchObject({ number: 103, building: 9, plan: "A", floor: 1, status: "unavailable" });
  });
});

describe("windowOf", () => {
  it("buckets homes by move-in window", () => {
    expect(countByWindow(units, today)).toEqual({ now: 8, "30": 9, "60": 0, tbd: 5 });
    expect(windowOf(units[138], today)).toBe("30");
  });
});

describe("rankUnits", () => {
  it("prefers ready two-bedroom ground-floor homes when asked", () => {
    const top = rankUnits(units, { ...DEFAULT_PREFS, beds: 2, noStairs: true }, today);
    expect(top).toHaveLength(5);
    expect(top[0].unit.number).toBe(199);
    expect(top[0].reasons).toContain("ground floor");
  });
});

describe("parseAvailability", () => {
  it("drops malformed records and keeps valid ones", () => {
    const parsed = parseAvailability({
      updatedAt: "2026-12-08T10:00:00Z",
      open: [{ number: 5, status: "available" }, { number: 999, status: "available" }, { number: 7, status: "leased" }, "junk"],
    });
    expect(parsed?.open).toEqual([{ number: 5, status: "available" }]);
    expect(parseAvailability({ nope: true })).toBeNull();
  });
});
