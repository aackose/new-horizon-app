import { planByLetter } from "../data/plans";
import { EXTRA_MONTHLY } from "../data/site";
import { money } from "./format";
import type { Match, MatchPrefs, Unit } from "./types";
import { facingOf, isOpen, windowOf } from "./units";

export const DEFAULT_PREFS: MatchPrefs = {
  when: "now", beds: 0, budget: 1600, noStairs: false, topFloor: false, cool: false, bright: false, pet: false,
};

/** Score every open home against a renter's preferences and return the best five. */
export function rankUnits(units: readonly Unit[], prefs: MatchPrefs, today: Date, limit = 5): Match[] {
  return units
    .filter(isOpen)
    .map((unit) => {
      const plan = planByLetter(unit.plan);
      const window = windowOf(unit, today);
      const facing = facingOf(unit);
      const cost = plan.rent + EXTRA_MONTHLY;
      const ready = unit.status === "available";
      let raw = 50;
      const reasons: string[] = [];

      if (prefs.when === "now") {
        if (ready) { raw += 25; reasons.push("ready now"); } else raw -= 25;
      } else if (prefs.when === "30") {
        if (window === "now" || window === "30") { raw += 20; reasons.push(ready ? "ready now" : "opens within 30 days"); } else raw -= 10;
      } else if (ready) reasons.push("ready now");

      if (prefs.beds !== 0) {
        if (plan.beds === prefs.beds) { raw += 20; reasons.push(`${plan.beds} bedroom`); } else raw -= 40;
      }

      if (cost <= prefs.budget) { raw += 15; reasons.push(`${money(prefs.budget - cost)} under budget`); }
      else { raw -= Math.min(40, Math.round((cost - prefs.budget) / 10)); reasons.push(`${money(cost - prefs.budget)} over budget`); }

      if (prefs.noStairs) { if (unit.floor === 1) { raw += 10; reasons.push("ground floor"); } else raw -= 8; }
      if (prefs.topFloor) { if (unit.floor === 2) { raw += 10; reasons.push("top floor"); } else raw -= 8; }
      if (prefs.cool) { if (!facing.includes("west")) { raw += 8; reasons.push("no west windows"); } else raw -= 6; }
      if (prefs.bright && facing.includes("south")) { raw += 8; reasons.push("south light"); }
      if (prefs.pet) { reasons.push("pets welcome"); if (unit.floor === 1) raw += 4; }

      return { unit, raw, score: Math.max(0, Math.min(99, Math.round(raw * 0.82))), reasons, cost };
    })
    .sort((a, b) => b.raw - a.raw || a.unit.number - b.unit.number)
    .slice(0, limit)
    .map(({ unit, score, reasons, cost }) => ({ unit, score, reasons, cost }));
}
