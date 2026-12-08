import { getAvailability } from "./availability";
import type { Availability, Unit } from "./types";
import { buildUnits } from "./units";

/** Availability plus the expanded unit list, for server components. */
export async function loadUnits(): Promise<{ availability: Availability; units: Unit[]; now: Date }> {
  const availability = await getAvailability();
  return { availability, units: buildUnits(availability.open), now: new Date() };
}
