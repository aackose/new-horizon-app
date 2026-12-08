import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { MapExplorer } from "@/components/map/MapExplorer";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "3D Community Map",
  description: "Explore The New Horizon apartments in San Antonio, TX in 3D. See all 15 buildings, both pools and every home that is open now or opening soon.",
  path: "/map",
});

export default async function MapPage() {
  const { availability, now } = await loadUnits();
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Community map</h1>
        <p>All 15 buildings and 204 homes. Green homes are ready now, amber ones are opening soon.</p>
      </header>
      <section className="section" style={{ paddingTop: 18 }} aria-label="3D map of the community">
        <Suspense fallback={<p className="card mut">Loading the map…</p>}>
          <MapExplorer initial={availability} now={now.toISOString()} />
        </Suspense>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["3D map", "/map"]])} />
    </div>
  );
}
