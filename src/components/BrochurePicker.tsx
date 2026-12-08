"use client";

import { useRouter } from "next/navigation";
import { PLANS } from "@/data/plans";
import { ShareActions } from "./ShareActions";

/** Choose which floor plans the brochure shows. The share link always points at the current choice. */
export function BrochurePicker({ selected }: { selected: string[] }) {
  const router = useRouter();
  const all = selected.length === PLANS.length;
  const path = all ? "/brochure" : `/brochure?plans=${selected.join(",")}`;
  const go = (slugs: string[]) => router.replace(slugs.length === PLANS.length ? "/brochure" : `/brochure?plans=${slugs.join(",")}`, { scroll: false });
  const toggle = (slug: string) => {
    const next = selected.includes(slug) ? selected.filter((s) => s !== slug) : PLANS.map((p) => p.slug).filter((s) => s === slug || selected.includes(s));
    if (next.length) go(next);
  };

  return (
    <section className="card no-print" aria-labelledby="picker-title">
      <h2 id="picker-title">Build your brochure</h2>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lab" style={{ marginTop: 0 }}>Floor plans to include</legend>
        <div className="opts">
          <button type="button" className="chip" aria-pressed={all} onClick={() => go(PLANS.map((p) => p.slug))}>All floor plans</button>
          {PLANS.map((p) => (
            <button key={p.slug} type="button" className="chip" aria-pressed={!all && selected.includes(p.slug)} onClick={() => toggle(p.slug)}>{p.name}</button>
          ))}
        </div>
      </fieldset>
      <p className="lab">Send or keep it</p>
      <ShareActions
        path={path}
        title="E-Brochure for The New Horizon"
        emailSubject="E-Brochure for The New Horizon"
        message="Here is the e-brochure for The New Horizon apartments in San Antonio, TX."
        showPrint
      />
      <p className="small mut">The link always points at the floor plans you picked above.</p>
    </section>
  );
}
