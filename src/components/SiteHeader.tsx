import Link from "next/link";
import { SITE } from "@/data/site";
import { NAV } from "@/lib/seo";
import { Icon } from "./Icon";

export function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="10" fill="#0B8F5A" />
      <circle cx="16" cy="17" r="6.5" fill="#FFC964" />
      <rect x="4" y="17" width="24" height="11" fill="#0B8F5A" />
      <path d="M7 18h18M10 22h12M13 26h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label={`${SITE.name}, home`}>
          <Logo />
          <span>
            {SITE.name}
            <small>San Antonio, Texas</small>
          </span>
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <div className="actions">
          <Link href="/login/resident" className="icon-btn" aria-label="Resident login" title="Resident login">
            <Icon name="key" />
          </Link>
          <Link href="/login/management" className="icon-btn" aria-label="Property management login" title="Property management login">
            <Icon name="building" />
          </Link>
          <Link href="/visit" className="btn go only-wide">Book a visit</Link>
        </div>
      </div>
    </header>
  );
}
