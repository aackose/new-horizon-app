import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { VisitForm } from "@/components/VisitForm";
import { VisitList } from "@/components/VisitList";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a Visit",
  description: "Book an in-person or virtual visit to The New Horizon apartments in San Antonio, TX, or join the waitlist for the floor plan you want.",
  path: "/visit",
});

export default function VisitPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Book a Visit</h1>
        <p>Pick a floor plan, a day and a time. The leasing office is open {SITE.hours}.</p>
      </header>
      <div className="section cols2" style={{ paddingTop: 18, alignItems: "start" }}>
        <Suspense fallback={<p className="card mut">Loading the form…</p>}>
          <VisitForm />
        </Suspense>
        <section aria-labelledby="requests-title" className="stack">
          <h2 id="requests-title" style={{ fontSize: 20, fontWeight: 800 }}>Your requests</h2>
          <VisitList />
        </section>
      </div>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Book a Visit", "/visit"]])} />
    </div>
  );
}
