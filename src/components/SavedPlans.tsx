"use client";

import Link from "next/link";
import { PLANS } from "@/data/plans";
import { EXTRA_MONTHLY } from "@/data/site";
import { money, planSpec } from "@/lib/format";
import { SAVED_KEY, useStoredList } from "@/lib/storage";
import { Icon } from "./Icon";

export function SavedPlans() {
  const [saved, setSaved] = useStoredList<string>(SAVED_KEY);
  const plans = PLANS.filter((p) => saved.includes(p.slug));
  if (!plans.length) {
    return (
      <div className="card stack" style={{ justifyItems: "start" }}>
        <p><b>Nothing saved yet.</b></p>
        <p className="mut">Tap the bookmark on a floor plan to keep it here. Saved plans stay on this device.</p>
        <Link className="btn" href="/floor-plans"><Icon name="area" size={18} />Browse floor plans</Link>
      </div>
    );
  }
  return (
    <ul className="stack">
      {plans.map((p) => (
        <li key={p.slug} className="urow" style={{ flexWrap: "wrap" }}>
          <span className="un dark">{p.letter}</span>
          <span><b>{p.name}</b><small>{planSpec(p)}</small></span>
          <span className="pr">{money(p.rent)}<small>about {money(p.rent + EXTRA_MONTHLY)} all in</small></span>
          <span style={{ display: "flex", gap: 8, width: "100%" }}>
            <Link className="btn f" href={`/floor-plans/${p.slug}`}><Icon name="area" size={18} />View plan</Link>
            <button type="button" className="btn ol f" onClick={() => setSaved(saved.filter((s) => s !== p.slug))}><Icon name="close" size={16} />Remove</button>
          </span>
        </li>
      ))}
    </ul>
  );
}
