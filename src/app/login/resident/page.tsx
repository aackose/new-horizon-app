import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { NewTab } from "@/components/NewTab";

export const metadata = pageMeta({ title: "Resident Login", description: "Resident sign-in for The New Horizon.", path: "/login/resident", index: false });

/** Placeholder. Replace with the real sign-in flow when the auth backend is connected. */
export default function ResidentLoginPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/login">Log in</Link><span aria-hidden="true">/</span><span aria-current="page">Resident</span></nav>
        <h1>Resident login</h1>
      </header>
      <div className="section" style={{ paddingTop: 18, maxWidth: 560 }}>
        <div className="login-card">
          <span className="ic"><Icon name="key" size={26} /></span>
          <h2>Sign-in on this site is coming soon</h2>
          <p className="mut">Until then, pay rent and send maintenance requests in the existing resident portal.</p>
          <a className="btn go" href={SITE.residentPortalUrl} target="_blank" rel="noopener noreferrer"><Icon name="key" size={18} />Open the resident portal<NewTab /></a>
          <p className="mut small">Need help? Call the office at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        </div>
      </div>
    </div>
  );
}
