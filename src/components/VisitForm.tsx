"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ACCESS_NEEDS } from "@/data/content";
import { PLANS, planBySlug } from "@/data/plans";
import { SITE } from "@/data/site";
import { isoDay, money, planSpec, shortDate } from "@/lib/format";
import { useStoredList, VISITS_KEY } from "@/lib/storage";
import type { VisitRequest } from "@/lib/types";
import { parseVisitRequest, type VisitField } from "@/lib/visits";
import { PlanDiagram } from "./PlanDiagram";
import { Icon } from "./Icon";

export interface StoredVisit extends VisitRequest {
  id: string;
  delivered: boolean;
  createdAt: string;
}

function upcomingDays(count: number): Date[] {
  const days: Date[] = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d)); // the office is closed on Sunday
  }
  return days;
}

function slotsFor(day: string): string[] {
  const saturday = new Date(`${day}T12:00:00`).getDay() === 6;
  const slots: string[] = [];
  for (let h = saturday ? 10 : 9; h <= (saturday ? 15 : 17); h += 1) slots.push(`${h > 12 ? h - 12 : h}:00 ${h < 12 ? "AM" : "PM"}`);
  return slots;
}

export function VisitForm() {
  const params = useSearchParams();
  const [visits, setVisits] = useStoredList<StoredVisit>(VISITS_KEY);
  const [mode, setMode] = useState<VisitRequest["mode"]>(params.get("mode") === "waitlist" ? "waitlist" : "visit");
  const [planSlug, setPlanSlug] = useState(() => planBySlug(params.get("plan") ?? "")?.slug ?? PLANS[0].slug);
  const [kind, setKind] = useState<"In person" | "Virtual">("In person");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [moveIn, setMoveIn] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<VisitField | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<StoredVisit | null>(null);

  const unitParam = Number(params.get("unit"));
  const unit = Number.isInteger(unitParam) && unitParam >= 1 && unitParam <= 204 ? unitParam : undefined;
  const plan = planBySlug(planSlug) ?? PLANS[0];
  const [days] = useState(() => upcomingDays(14));
  const [today] = useState(() => isoDay(new Date()));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const draft = { mode, plan: plan.slug, unit, kind, day: mode === "visit" ? day : moveIn, time, name, phone, needs, company };
    const parsed = parseVisitRequest(draft);
    if (!parsed.ok) {
      setError(parsed.error);
      setErrorField(parsed.field ?? null);
      if (parsed.field === "name" || parsed.field === "phone") document.getElementById(`visit-${parsed.field}`)?.focus();
      return;
    }
    setError("");
    setErrorField(null);
    setBusy(true);
    let delivered = false;
    try {
      const res = await fetch("/api/visits", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) });
      if (res.status === 422) { setError(((await res.json()) as { error?: string }).error ?? "Please check the form."); setBusy(false); return; }
      delivered = res.ok && ((await res.json()) as { delivered?: boolean }).delivered === true;
    } catch {
      delivered = false;
    }
    const stored: StoredVisit = { ...parsed.value, id: `${Date.now()}`, delivered, createdAt: new Date().toISOString() };
    setVisits([stored, ...visits]);
    setDone(stored);
    setBusy(false);
  };

  if (done) {
    return (
      <div className="card stack" role="status">
        <h2>{done.mode === "visit" ? "Visit request saved" : "Waitlist request saved"}</h2>
        <p>{plan.name}{done.unit ? ` · Unit ${done.unit}` : ""}{done.mode === "visit" ? ` · ${shortDate(done.day)} at ${done.time} · ${done.kind}` : ` · move-in around ${shortDate(done.day)}`}</p>
        {done.delivered ? (
          <p className="notice ok">Sent to the leasing office. They will call {done.phone} to confirm.</p>
        ) : (
          <p className="notice">This request is saved on your device and has not reached the leasing office yet. Call {SITE.phone} to confirm it.</p>
        )}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn go" href={SITE.phoneHref}><Icon name="phone" size={18} />Call {SITE.phone}</a>
          <button type="button" className="btn ol" onClick={() => { setDone(null); setDay(""); setTime(""); }}><Icon name="plus" size={18} />Make another request</button>
        </div>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="card stack">
        <div className="seg" role="group" aria-label="Request type" style={{ display: "flex" }}>
          <button type="button" style={{ flex: 1, justifyContent: "center" }} aria-pressed={mode === "visit"} onClick={() => setMode("visit")}>Visit</button>
          <button type="button" style={{ flex: 1, justifyContent: "center" }} aria-pressed={mode === "waitlist"} onClick={() => setMode("waitlist")}>Waitlist</button>
        </div>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="lab" style={{ marginTop: 0 }}>Floor plan</legend>
          <div className="opts">
            {PLANS.map((p) => (
              <button key={p.slug} type="button" className="chip" aria-pressed={p.slug === plan.slug} onClick={() => setPlanSlug(p.slug)}>{p.name}</button>
            ))}
          </div>
        </fieldset>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 96, flex: "none", background: "var(--bg)", borderRadius: 14, padding: 8 }}><PlanDiagram plan={plan} labels={false} /></div>
          <p><b>{plan.name}{unit ? ` · Unit ${unit}` : ""}</b><br /><span className="mut">{planSpec(plan)}</span><br />{money(plan.rent)} /mo rent</p>
        </div>
      </div>

      {mode === "visit" ? (
        <div className="card">
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="lab" style={{ marginTop: 0 }}>How would you like to visit?</legend>
            <div className="opts">
              {(["In person", "Virtual"] as const).map((k) => (
                <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>
              ))}
            </div>
          </fieldset>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="lab">Day</legend>
            <div className="days">
              {days.map((d) => {
                const key = isoDay(d);
                return (
                  <button key={key} type="button" className="day" aria-pressed={day === key} onClick={() => { setDay(key); setTime(""); }}>
                    {d.toLocaleDateString("en-US", { weekday: "short" })}<b>{d.getDate()}</b>{d.toLocaleDateString("en-US", { month: "short" })}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="lab">Time</legend>
            {day ? (
              <div className="opts">
                {slotsFor(day).map((t) => (
                  <button key={t} type="button" className="chip" aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>
                ))}
              </div>
            ) : <p className="mut">Choose a day to see times.</p>}
          </fieldset>
        </div>
      ) : (
        <div className="card">
          <label className="f">When would you like to move in?
            <input type="date" value={moveIn} min={today} onChange={(e) => setMoveIn(e.target.value)} />
          </label>
          <p className="mut small" style={{ marginTop: 10 }}>The office will call when a {plan.name} home is coming up.</p>
        </div>
      )}

      <div className="card stack">
        <label className="f">Full name
          <input id="visit-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required aria-invalid={errorField === "name" || undefined} aria-describedby={errorField === "name" ? "visit-error" : undefined} />
        </label>
        <label className="f">Phone number
          <input id="visit-phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} required aria-invalid={errorField === "phone" || undefined} aria-describedby={errorField === "phone" ? "visit-error" : undefined} />
        </label>
        <label className="sr-only" aria-hidden="true">Company
          <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="lab" style={{ marginTop: 4 }}>Accessibility needs (optional)</legend>
          <div className="opts">
            {ACCESS_NEEDS.map((n) => (
              <button key={n} type="button" className="chip" aria-pressed={needs.includes(n)} onClick={() => setNeeds(needs.includes(n) ? needs.filter((x) => x !== n) : [...needs, n])}>{n}</button>
            ))}
          </div>
        </fieldset>
      </div>

      {error && <p id="visit-error" className="notice" role="alert">{error}</p>}
      <button type="submit" className="btn go" disabled={busy}><Icon name={mode === "visit" ? "cal" : "list"} size={18} />{busy ? "Sending…" : mode === "visit" ? "Request visit" : "Join waitlist"}</button>
      <p className="mut small">We use your name and phone number only to arrange this request. See the <Link href="/privacy">Privacy Policy</Link>.</p>
    </form>
  );
}
