"use client";

import { planBySlug } from "@/data/plans";
import { SITE } from "@/data/site";
import { parseDay, shortDate } from "@/lib/format";
import { useStoredList, VISITS_KEY } from "@/lib/storage";
import type { StoredVisit } from "./VisitForm";
import { Icon } from "./Icon";

export function VisitList() {
  const [visits, setVisits] = useStoredList<StoredVisit>(VISITS_KEY);
  if (!visits.length) return <p className="card mut">No requests yet. Requests you make on this device show up here.</p>;
  return (
    <ul className="stack">
      {visits.map((v) => {
        const plan = planBySlug(v.plan);
        return (
          <li key={v.id} className={`trip${v.delivered ? " sent" : ""}`}>
            <span className="st">{v.mode === "visit" ? "VISIT REQUEST" : "WAITLIST"} · {v.delivered ? "SENT TO THE OFFICE" : "NOT YET CONFIRMED"}</span>
            <b>{plan?.name ?? "Floor plan"}{v.unit ? ` · Unit ${v.unit}` : ""}</b>
            <span>
              {v.mode === "visit"
                ? `${parseDay(v.day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at ${v.time} · ${v.kind}`
                : `Move-in around ${shortDate(v.day)}`}
            </span>
            <span className="mut">{v.name} · {v.phone}</span>
            {v.needs.length > 0 && <span className="mut">Access needs: {v.needs.join(", ")}</span>}
            {!v.delivered && <span className="mut small">Saved on this device only. Call the office to confirm.</span>}
            <div className="row">
              <a className="btn go" href={SITE.phoneHref}><Icon name="phone" size={18} />Call to confirm</a>
              <button type="button" className="btn ol" onClick={() => setVisits(visits.filter((x) => x.id !== v.id))}><Icon name="close" size={16} />Remove</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
