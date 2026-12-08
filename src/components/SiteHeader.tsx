import Link from "next/link";
import { SITE } from "@/data/site";
import { HEADER_NAV } from "@/lib/seo";
import { Icon } from "./Icon";
import { LoginMenu } from "./LoginMenu";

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
          {HEADER_NAV.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <div className="actions">
          <LoginMenu />
          <Link href="/visit" className="btn go visit-cta"><Icon name="cal" size={18} />Book a Visit</Link>
        </div>
      </div>
    </header>
  );
}
