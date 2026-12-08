import Link from "next/link";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Log In", description: "Log in as a resident or as property management.", path: "/login", index: false });

export default function LoginPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Log in</h1>
        <p>Choose how you use The New Horizon.</p>
      </header>
      <div className="section login-grid" style={{ paddingTop: 18 }}>
        <Link className="login-card" href="/login/resident">
          <span className="ic"><Icon name="key" size={26} /></span>
          <h2>Resident</h2>
          <p className="mut">Pay rent, request maintenance and see community notices.</p>
          <span className="link">Continue<Icon name="arrow" size={18} /></span>
        </Link>
        <Link className="login-card" href="/login/management">
          <span className="ic"><Icon name="building" size={26} /></span>
          <h2>Property management</h2>
          <p className="mut">Update availability, review visit requests and manage the community.</p>
          <span className="link">Continue<Icon name="arrow" size={18} /></span>
        </Link>
      </div>
    </div>
  );
}
