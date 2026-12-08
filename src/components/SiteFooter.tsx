import Link from "next/link";
import { SITE } from "@/data/site";
import { LEGAL_NAV, NAV } from "@/lib/seo";
import { ConsentSettingsButton } from "./ConsentBanner";
import { NewTab } from "./NewTab";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap cols">
        <div>
          <p className="ft-title">{SITE.name}</p>
          <address>
            {SITE.street}<br />
            {SITE.city}, {SITE.region} {SITE.postalCode}<br />
            <a href={SITE.phoneHref}>{SITE.phone}</a> · TTY: {SITE.tty}
          </address>
          <p>{SITE.hours}</p>
          <p>Professionally managed by {SITE.manager}</p>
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
        <nav aria-label="Help and residents">
          <p className="ft-title">Help and residents</p>
          <ul>
            <li><Link href="/visit">Book a Visit</Link></li>
            <li><Link href="/brochure">E-brochure</Link></li>
            <li><Link href="/refer">Refer a friend</Link></li>
            <li><Link href="/pets">Pet policy</Link></li>
            <li><Link href="/saved">Saved plans</Link></li>
            <li><a href={SITE.applyUrl} target="_blank" rel="noopener noreferrer">Apply online<NewTab size={13} /></a></li>
            <li><Link href="/login/resident">Resident login</Link></li>
            <li><Link href="/login/management">Property management login</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap legal">
        <p>Copyright © {new Date().getFullYear()} {SITE.name}. All designs, content, and images are subject to copyright laws. All rights reserved.</p>
        <nav aria-label="Legal">
          <ul>
            {LEGAL_NAV.map(([href, label]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><ConsentSettingsButton /></li>
          </ul>
        </nav>
        <p><Link href="/fair-housing">Equal Housing Opportunity Policy</Link></p>
        <p className="fine">
          Availability of apartments, prices, special offers and specifications are subject to change without notice.
          Square footage shown for the floor plans is approximate.
        </p>
      </div>
    </footer>
  );
}
