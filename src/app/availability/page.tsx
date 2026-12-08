import { Suspense } from "react";
import { AvailabilityExplorer } from "@/components/AvailabilityExplorer";
import { JsonLd } from "@/components/JsonLd";
import { planByLetter } from "@/data/plans";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";
import { countByWindow, sortOpen } from "@/lib/units";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Available Apartments",
  description: "Apartments available now and opening soon at The New Horizon in San Antonio, TX. Filter by move-in date, bedrooms and floor, then see each home on the 3D map.",
  path: "/availability",
});

export default async function AvailabilityPage() {
  const { availability, units, now } = await loadUnits();
  const counts = countByWindow(units, now);
  const open = sortOpen(units);
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Available homes</h1>
        <p>{counts.now} ready now and {open.length - counts.now} opening soon, out of 204 homes. Choose one to see where it sits in the community.</p>
      </header>
      <section className="section" aria-label="Open homes">
        <Suspense
          fallback={
            <ul className="stack" style={{ gap: 8 }}>
              {open.map((u) => <li key={u.number} className="urow"><span className={`un${u.status === "soon" ? " soon" : ""}`}>{u.number}</span><span><b>{planByLetter(u.plan).name}</b> · Building {u.building} · Floor {u.floor}</span></li>)}
            </ul>
          }
        >
          <AvailabilityExplorer initial={availability} now={now.toISOString()} />
        </Suspense>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Availability", "/availability"]])} />
    </div>
  );
}
