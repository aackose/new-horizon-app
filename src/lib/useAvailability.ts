"use client";

import { useEffect, useMemo, useState } from "react";
import type { Availability, Unit } from "./types";
import { buildUnits } from "./units";

const REFRESH_MS = 60_000;

/**
 * Starts from the availability rendered on the server, then refreshes from
 * /api/availability every minute while the tab is visible.
 */
export function useAvailability(initial: Availability, serverNow: string): { units: Unit[]; today: Date; updatedAt: string } {
  const [data, setData] = useState(initial);
  const [today, setToday] = useState(() => new Date(serverNow));

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/availability", { headers: { Accept: "application/json" } });
        if (!res.ok) return;
        const next = (await res.json()) as Availability;
        if (!cancelled && Array.isArray(next.open)) {
          setData(next);
          setToday(new Date());
        }
      } catch {
        // Keep showing the last good data.
      }
    };
    const id = window.setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelled = true;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const units = useMemo(() => buildUnits(data.open), [data.open]);
  return { units, today, updatedAt: data.updatedAt };
}
