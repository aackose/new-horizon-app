import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>We could not find that page</h1>
        <p>It may have moved. These will get you back on track.</p>
      </header>
      <div className="section" style={{ paddingTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn go" href="/"><Icon name="home" size={18} />Home</Link>
        <Link className="btn ol" href="/availability"><Icon name="list" size={18} />Available homes</Link>
        <Link className="btn ol" href="/floor-plans"><Icon name="area" size={18} />Floor plans</Link>
      </div>
    </div>
  );
}
