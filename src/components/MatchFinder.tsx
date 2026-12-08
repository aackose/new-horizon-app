"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type CSSProperties, useMemo, useState } from "react";
import { planByLetter } from "@/data/plans";
import { money } from "@/lib/format";
import { DEFAULT_PREFS, rankUnits } from "@/lib/match";
import type { Availability, MatchPrefs } from "@/lib/types";
import { useAvailability } from "@/lib/useAvailability";
import { Icon } from "./Icon";

const WHEN: ReadonlyArray<readonly [MatchPrefs["when"], string]> = [["now", "Right away"], ["30", "Within a month"], ["any", "I am flexible"]];
const BEDS: ReadonlyArray<readonly [MatchPrefs["beds"], string]> = [[0, "Any"], [1, "1"], [2, "2"], [3, "3"]];
type Toggle = "noStairs" | "topFloor" | "cool" | "bright" | "pet";
const TOGGLES: ReadonlyArray<readonly [Toggle, string]> = [
  ["noStairs", "No stairs"], ["topFloor", "Nobody above me"], ["cool", "Cooler afternoons"], ["bright", "Steady daylight"], ["pet", "I have a pet"],
];

export function MatchFinder({ initial, now }: { initial: Availability; now: string }) {
  const { units, today } = useAvailability(initial, now);
  const params = useSearchParams();
  const [prefs, setPrefs] = useState<MatchPrefs>(() => {
    const beds = Number(params.get("beds"));
    return { ...DEFAULT_PREFS, beds: beds === 1 || beds === 2 || beds === 3 ? beds : 0 };
  });
  const matches = useMemo(() => rankUnits(units, prefs, today), [units, prefs, today]);

  const toggle = (key: Toggle) =>
    setPrefs((p) => {
      const next: MatchPrefs = { ...p };
      next[key] = !p[key];
      if (key === "noStairs" && next.noStairs) next.topFloor = false;
      if (key === "topFloor" && next.topFloor) next.noStairs = false;
      return next;
    });

  return (
    <div className="cols2">
      <form className="card" onSubmit={(e) => e.preventDefault()} aria-label="Your preferences">
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="lab" style={{ marginTop: 0 }}>When are you moving?</legend>
          <div className="opts">
            {WHEN.map(([value, label]) => (
              <button key={value} type="button" className="chip" aria-pressed={prefs.when === value} onClick={() => setPrefs((p) => ({ ...p, when: value }))}>{label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="lab">Bedrooms</legend>
          <div className="opts">
            {BEDS.map(([value, label]) => (
              <button key={value} type="button" className="chip" aria-pressed={prefs.beds === value} onClick={() => setPrefs((p) => ({ ...p, beds: value }))}>{label}</button>
            ))}
          </div>
        </fieldset>
        <label className="lab" htmlFor="budget" style={{ display: "block" }}>Monthly budget, bills included · {money(prefs.budget)}</label>
        <input id="budget" type="range" min={1200} max={2200} step={25} value={prefs.budget} onChange={(e) => setPrefs((p) => ({ ...p, budget: Number(e.target.value) }))} />
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="lab">What matters to you</legend>
          <div className="opts">
            {TOGGLES.map(([key, label]) => (
              <button key={key} type="button" className="chip" aria-pressed={prefs[key]} onClick={() => toggle(key)}>{label}</button>
            ))}
          </div>
        </fieldset>
        <p className="mut small" style={{ marginTop: 16 }}>
          All-in cost adds about $280 of flat monthly charges to list rent. Floors and window direction are indicative until the site plan is confirmed.
        </p>
      </form>

      <section aria-labelledby="matches-title" className="stack" style={{ alignContent: "start" }}>
        <h2 id="matches-title" style={{ fontSize: 20, fontWeight: 800 }}>Your best matches</h2>
        <div className="stack" style={{ gap: 8 }} aria-live="polite">
          {matches.length ? matches.map((m) => {
            const plan = planByLetter(m.unit.plan);
            return (
              <div key={m.unit.number} className="mrow">
                <span className="score" style={{ "--v": m.score } as CSSProperties} aria-label={`Match score ${m.score} out of 99`}><span>{m.score}</span></span>
                <span><b>Unit {m.unit.number}, {plan.name}</b><br />{money(m.cost)} a month all in<br /><span className="why">{m.reasons.join(" · ")}</span></span>
                <Link className="btn" href={`/map?unit=${m.unit.number}`} aria-label={`View unit ${m.unit.number} on the map`}><Icon name="cube" size={16} />View</Link>
              </div>
            );
          }) : <p className="card mut">No open homes right now. Join the waitlist and the office will call when one comes up.</p>}
        </div>
        {matches.length > 0 && (
          <Link className="btn go" href={`/map?units=${matches.map((m) => m.unit.number).join(",")}`}><Icon name="cube" />Show these on the map</Link>
        )}
      </section>
    </div>
  );
}
