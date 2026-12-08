import Link from "next/link";
import { SITE } from "@/data/site";
import { NAV } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap cols">
        <div>
          <p className="ft-title">{SITE.name}</p>
          <address>
            {SITE.street}<br />
            {SITE.city}, {SITE.region} {SITE.postalCode}<br />
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </address>
          <p>{SITE.hours}</p>
        </div>
        <nav aria-label="Footer">
          <p className="ft-title">Explore</p>
          <ul>
            {NAV.map(([href, label]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><Link href="/find-my-match">Find my match</Link></li>
          </ul>
        </nav>
        <nav aria-label="Residents and applicants">
          <p className="ft-title">Residents and applicants</p>
          <ul>
            <li><Link href="/visit">Book a visit</Link></li>
            <li><a href={SITE.applyUrl} target="_blank" rel="noopener noreferrer">Apply online</a></li>
            <li><Link href="/login/resident">Resident login</Link></li>
            <li><Link href="/login/management">Property management login</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap fine">
        Rents, availability, floors and move-in dates are indicative and change often. Confirm with the leasing office.
        Professionally managed by {SITE.manager}.
      </p>
    </footer>
  );
}
