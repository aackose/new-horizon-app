import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/data/site";
import { LEGAL_NAV } from "@/lib/seo";

/** Shared frame for policy pages: title, last-revised date, readable column, links to the other policies. */
export function LegalPage({ title, intro, path, children }: { title: string; intro: string; path: string; children: ReactNode }) {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>{title}</h1>
        <p>{intro}</p>
        <p className="small">Last revised {SITE.policyDate}.</p>
      </header>
      <div className="section prose" style={{ paddingTop: 18 }}>{children}</div>
      <nav className="section" aria-label="Other policies">
        <ul className="opts">
          {[...LEGAL_NAV, ["/fair-housing", "Equal Housing Opportunity"] as const].filter(([href]) => href !== path).map(([href, label]) => (
            <li key={href}><Link className="chip" href={href}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export function ContactBlock() {
  return (
    <address>
      {SITE.name}<br />
      Attn: Leasing Office<br />
      {SITE.street}<br />
      {SITE.city}, {SITE.region} {SITE.postalCode}<br />
      Phone: <a href={SITE.phoneHref}>{SITE.phone}</a> · TTY: {SITE.tty}
    </address>
  );
}
