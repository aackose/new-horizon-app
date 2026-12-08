import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ShareActions } from "@/components/ShareActions";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Refer a Friend",
  description: "Know someone looking for an apartment in San Antonio, TX? Send them The New Horizon website by text, email or your favorite app.",
  path: "/refer",
});

export default function ReferPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/help">Help</Link><span aria-hidden="true">/</span><span aria-current="page">Refer a friend</span></nav>
        <h1>Refer a friend</h1>
        <p>Send our website to someone you know, by text, email or your favorite app.</p>
      </header>
      <div className="section" style={{ paddingTop: 18, maxWidth: 640 }}>
        <section className="card" aria-labelledby="share-title">
          <h2 id="share-title">Share our website</h2>
          <ShareActions
            path="/"
            title="The New Horizon"
            emailSubject="You may be interested in The New Horizon"
            message="You may be interested in The New Horizon apartments in San Antonio, TX."
          />
          <p className="small mut">We never see who you send it to. Sharing opens your own email or messaging app.</p>
        </section>
      </div>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Help", "/help"], ["Refer a friend", "/refer"]])} />
    </div>
  );
}
