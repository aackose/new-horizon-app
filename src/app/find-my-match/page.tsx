import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { MatchFinder } from "@/components/MatchFinder";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Find My Match",
  description: "Tell us when you are moving, how many bedrooms you need, your budget and what matters to you, and see the open apartments at The New Horizon that fit best.",
  path: "/find-my-match",
});

export default async function FindMyMatchPage() {
  const { availability, now } = await loadUnits();
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Find my match</h1>
        <p>Answer four quick questions and we will rank the open homes for you. Nothing is saved or sent.</p>
      </header>
      <section className="section" style={{ paddingTop: 18 }} aria-label="Match finder">
        <Suspense fallback={<p className="card mut">Loading your matches…</p>}>
          <MatchFinder initial={availability} now={now.toISOString()} />
        </Suspense>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Find my match", "/find-my-match"]])} />
    </div>
  );
}
