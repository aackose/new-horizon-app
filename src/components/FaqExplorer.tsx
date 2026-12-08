"use client";

import { useMemo, useState } from "react";
import type { FaqGroup } from "@/data/content";
import { Icon } from "./Icon";

/** Searchable, grouped questions. Everything is in the page HTML; the search only filters what is shown. */
export function FaqExplorer({ groups }: { groups: ReadonlyArray<FaqGroup> }) {
  const [query, setQuery] = useState("");
  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const shown = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, items: g.items.filter(([q, a]) => words.every((w) => `${q} ${a}`.toLowerCase().includes(w))) }))
        .filter((g) => g.items.length > 0),
    [groups, words],
  );
  const count = shown.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="stack">
      <div className="faq-search">
        <label htmlFor="faq-q">Search the questions</label>
        <div className="field">
          <Icon name="search" />
          <input id="faq-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try pets, parking or bills" autoComplete="off" />
        </div>
        <p className="small mut" role="status" aria-live="polite">
          {words.length ? `${count} ${count === 1 ? "question matches" : "questions match"}.` : `${count} questions in ${groups.length} topics.`}
        </p>
      </div>
      {!words.length && (
        <nav aria-label="Topics">
          <ul className="opts">
            {groups.map((g) => <li key={g.id}><a className="chip" href={`#${g.id}`}>{g.title}</a></li>)}
          </ul>
        </nav>
      )}
      {shown.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="stack faq-group" style={{ gap: 10 }}>
          <h2 id={`${g.id}-title`}>{g.title}</h2>
          {g.items.map(([q, a]) => (
            <details key={q} className="faq" open={words.length > 0 || undefined}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      ))}
      {count === 0 && <p className="card">No questions match that search. Try a different word, or call the leasing office.</p>}
    </div>
  );
}
