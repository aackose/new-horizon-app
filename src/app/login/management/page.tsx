import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Property Management Login", description: "Staff sign-in for The New Horizon.", path: "/login/management", index: false });

/** Placeholder. Replace with the real staff sign-in when the auth backend is connected. */
export default function ManagementLoginPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/login">Log in</Link><span aria-hidden="true">/</span><span aria-current="page">Property management</span></nav>
        <h1>Property management login</h1>
      </header>
      <div className="section" style={{ paddingTop: 18, maxWidth: 560 }}>
        <div className="login-card">
          <span className="ic"><Icon name="building" size={26} /></span>
          <h2>Staff sign-in is coming soon</h2>
          <p className="mut">This is where {SITE.manager} staff will update availability and review visit requests once sign-in is connected.</p>
          <Link className="btn ol" href="/"><Icon name="home" size={18} />Back to the site</Link>
        </div>
      </div>
    </div>
  );
}
