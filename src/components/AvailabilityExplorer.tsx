"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { planByLetter } from "@/data/plans";
import { EXTRA_MONTHLY } from "@/data/site";
import { type Filters, filtersFromParams, filtersToQuery, shownUnits } from "@/lib/filters";
import { money } from "@/lib/format";
import type { Availability, Unit } from "@/lib/types";
import { useAvailability } from "@/lib/useAvailability";
import { windowOf, WINDOW_LABEL } from "@/lib/units";
import { FilterBar } from "./FilterBar";
import { Icon } from "./Icon";

const bedsOf = (u: Unit) => planByLetter(u.plan).beds;

export function AvailabilityExplorer({ initial, now }: { initial: Availability; now: string }) {
  const { units, today } = useAvailability(initial, now);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<Filters>(() => filtersFromParams(new URLSearchParams(params.toString())));

  const change = (next: Filters) => {
    setFilters(next);
    router.replace(`${pathname}${filtersToQuery(next)}`, { scroll: false });
  };
  const shown = useMemo(() => shownUnits(units, filters, bedsOf, today), [units, filters, today]);

  return (
    <div className="stack">
      <FilterBar filters={filters} units={units} today={today} onChange={change} />
      <p className="mut small" aria-live="polite">{shown.length} {shown.length === 1 ? "home matches" : "homes match"}.</p>
      {shown.length ? (
        <ul className="stack" style={{ gap: 8 }}>
          {shown.map((u) => {
            const plan = planByLetter(u.plan);
            const w = windowOf(u, today);
            return (
              <li key={u.number}>
                <Link className="urow" href={`/map${filtersToQuery(filters, { unit: u.number })}`}>
                  <span className={`un${u.status === "soon" ? " soon" : ""}`}>{u.number}</span>
                  <span>
                    <b>{plan.name}</b> · Building {u.building} · Floor {u.floor}
                    <small>{plan.beds} bed · {plan.baths} bath · {plan.sqft.toLocaleString("en-US")} sq ft · {w ? WINDOW_LABEL[w] : ""}</small>
                  </span>
                  <span className="pr">{money(plan.rent)}<small>about {money(plan.rent + EXTRA_MONTHLY)} all in</small></span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="card">
          <p><b>No open homes match these filters.</b></p>
          <p className="mut">Clear a filter, or join the waitlist and the office will call when one comes up.</p>
          <p style={{ marginTop: 12 }}><Link className="btn" href="/visit?mode=waitlist"><Icon name="list" size={18} />Join the waitlist</Link></p>
        </div>
      )}
    </div>
  );
}
