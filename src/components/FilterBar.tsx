"use client";

import Link from "next/link";
import type { Filters } from "@/lib/filters";
import type { MoveWindow, Unit } from "@/lib/types";
import { countByWindow } from "@/lib/units";
import { Icon } from "./Icon";

const WINDOWS: ReadonlyArray<readonly [MoveWindow, string, string]> = [
  ["now", "Now", "var(--go)"],
  ["30", "30 days", "var(--soon)"],
  ["60", "31 to 60", "#E3BE7F"],
  ["tbd", "Soon", "#cfd8e3"],
];

interface Props {
  filters: Filters;
  units: readonly Unit[];
  today: Date;
  onChange: (next: Filters) => void;
}

/** Move-in window, bedroom and floor filters shared by the list and the 3D map. */
export function FilterBar({ filters, units, today, onChange }: Props) {
  const counts = countByWindow(units, today);

  return (
    <div className="filters" role="group" aria-label="Filter homes">
      <Link className="chip" href="/find-my-match"><Icon name="spark" size={18} />Match</Link>
      {filters.picks && (
        <button type="button" className="chip" aria-pressed="true" onClick={() => onChange({ ...filters, picks: null })}>
          Your {filters.picks.length} matches<Icon name="close" size={14} aria-label="Clear matches" />
        </button>
      )}
      <span className="sep" aria-hidden="true" />
      {WINDOWS.map(([key, label, color]) => (
        <button key={key} type="button" className="chip" aria-pressed={filters.when === key} onClick={() => onChange({ ...filters, when: filters.when === key ? null : key })}>
          <span className="dot" style={{ background: color }} />{label} <em>{counts[key]}</em>
        </button>
      ))}
      <span className="sep" aria-hidden="true" />
      {([1, 2, 3] as const).map((n) => (
        <button key={n} type="button" className="chip" aria-pressed={filters.beds === n} onClick={() => onChange({ ...filters, beds: filters.beds === n ? null : n })}>{n} bed</button>
      ))}
      <span className="sep" aria-hidden="true" />
      {([1, 2] as const).map((n) => (
        <button key={n} type="button" className="chip" aria-pressed={filters.floor === n} onClick={() => onChange({ ...filters, floor: filters.floor === n ? null : n })}>Floor {n}</button>
      ))}
    </div>
  );
}
