import Link from "next/link";
import { BrochurePicker } from "@/components/BrochurePicker";
import { GalleryImage } from "@/components/GalleryImage";
import { JsonLd } from "@/components/JsonLd";
import { PlanDiagram } from "@/components/PlanDiagram";
import { COMMUNITY_AMENITIES, HOME_FEATURES } from "@/data/content";
import { PLANS } from "@/data/plans";
import { EXTRA_MONTHLY, SITE } from "@/data/site";
import { money } from "@/lib/format";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "E-Brochure",
  description: "The New Horizon e-brochure: floor plans, rent, amenities and contact details for our San Antonio, TX apartments. Print it, save it as a PDF, or send it by email or text.",
  path: "/brochure",
});

type Props = { searchParams: Promise<{ plans?: string }> };

export default async function BrochurePage({ searchParams }: Props) {
  const { plans: raw } = await searchParams;
  const wanted = (raw ?? "").split(",");
  const picked = PLANS.filter((p) => wanted.includes(p.slug));
  const plans = picked.length ? picked : PLANS;

  return (
    <div className="wrap">
      <header className="page-head no-print">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/help">Help</Link><span aria-hidden="true">/</span><span aria-current="page">E-brochure</span></nav>
        <h1>E-brochure</h1>
        <p>Pick the floor plans you want, then print it, save it as a PDF, or send the link.</p>
      </header>
      <div className="section stack" style={{ paddingTop: 18 }}>
        <BrochurePicker selected={plans.map((p) => p.slug)} />

        <article className="brochure" aria-label="Brochure">
          <header className="dh">
            <p className="h">{SITE.name}</p>
            <p>{SITE.address}</p>
            <p>{SITE.phone} · TTY: {SITE.tty}</p>
            <p>{SITE.hours}</p>
            <p style={{ opacity: 0.8 }}>Professionally managed by {SITE.manager}</p>
          </header>

          <section aria-labelledby="b-plans">
            <h2 id="b-plans">Floor plans</h2>
            <div className="grid">
              {plans.map((p) => (
                <div key={p.slug} className="card b-plan">
                  <div className="b-photo"><GalleryImage path={p.photos[0].path} alt={`${p.photos[0].caption}, ${p.name}`} sizes="(min-width: 1080px) 280px, 100vw" /></div>
                  <h3>{p.name}</h3>
                  <table>
                    <tbody>
                      <tr><th scope="row">Bedrooms</th><td>{p.beds}</td></tr>
                      <tr><th scope="row">Bathrooms</th><td>{p.baths}</td></tr>
                      <tr><th scope="row">Square feet</th><td>{p.sqft.toLocaleString("en-US")}</td></tr>
                      <tr><th scope="row">Rent</th><td>{money(p.rent)} a month</td></tr>
                      <tr><th scope="row">About, all in</th><td>{money(p.rent + EXTRA_MONTHLY)} a month</td></tr>
                    </tbody>
                  </table>
                  <div className="b-diagram"><PlanDiagram plan={p} /></div>
                  <p className="small mut">Illustrative layout.</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cols2" aria-label="Amenities">
            <div className="card">
              <h2>Community amenities</h2>
              <ul className="dots">{COMMUNITY_AMENITIES.map(([, title, detail]) => <li key={title}>{title}{detail ? ` (${detail.toLowerCase()})` : ""}</li>)}</ul>
            </div>
            <div className="card">
              <h2>Apartment features</h2>
              <ul className="dots">{HOME_FEATURES.map(([, title, detail]) => <li key={title}>{title}{detail ? ` (${detail.toLowerCase()})` : ""}</li>)}</ul>
              <p style={{ marginTop: 10 }}><b>Pets welcome upon approval.</b> Breed restrictions apply. Please call for details.</p>
            </div>
          </section>

          <p className="small mut">
            Availability of apartments, prices, special offers and specifications are subject to change without notice.
            Square footage is approximate. Equal Housing Opportunity.
          </p>
        </article>
      </div>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Help", "/help"], ["E-brochure", "/brochure"]])} />
    </div>
  );
}
