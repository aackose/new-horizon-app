import Link from "next/link";
import { GalleryImage } from "@/components/GalleryImage";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PET_POLICY } from "@/data/content";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pet Policy",
  description: "Pets are welcome upon approval at The New Horizon apartments in San Antonio, TX: up to two dogs and two cats per home. Breed restrictions apply.",
  path: "/pets",
});

export default function PetsPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/help">Help</Link><span aria-hidden="true">/</span><span aria-current="page">Pet policy</span></nav>
        <h1>Pets welcome upon approval</h1>
        <p>Breed restrictions apply, including a small-breed restriction list. Please call for details.</p>
      </header>
      <div className="section cols2" style={{ paddingTop: 18, alignItems: "start" }}>
        <section className="card" aria-labelledby="policy-title">
          <h2 id="policy-title">The policy</h2>
          {PET_POLICY.map(([title, text]) => (
            <div key={title} className="hl"><Icon name="paw" /><div><b>{title}</b><span>{text}</span></div></div>
          ))}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a className="btn go f" href={SITE.phoneHref}><Icon name="phone" size={18} />Call {SITE.phone}</a>
            <Link className="btn ol f" href="/faq#pets"><Icon name="help" size={18} />Pet questions</Link>
          </div>
        </section>
        <figure className="ph" style={{ flex: "none" }}>
          <div className="im"><GalleryImage path="amenities/012A2222.jpg" alt="Pet waste station beside a tree in front of a two-story building at The New Horizon" sizes="(min-width: 1080px) 560px, 100vw" /></div>
          <figcaption>Pet stations around the grounds</figcaption>
        </figure>
      </div>
      <p className="section mut small">Assistance animals are not pets. If you have an assistance animal, tell the leasing office and they will explain what they need from you.</p>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Help", "/help"], ["Pet policy", "/pets"]])} />
    </div>
  );
}
