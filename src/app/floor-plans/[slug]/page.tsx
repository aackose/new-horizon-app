import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsentEmbed } from "@/components/ConsentEmbed";
import { GalleryImage } from "@/components/GalleryImage";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList } from "@/components/Lists";
import { PlanDiagram } from "@/components/PlanDiagram";
import { SaveButton } from "@/components/SaveButton";
import { HOME_FEATURES, MOVE_IN_CHECKS } from "@/data/content";
import { PLANS, planBySlug } from "@/data/plans";
import { CHARGES, EXTRA_MONTHLY, SITE, TOURS } from "@/data/site";
import { money, planSpec, plural } from "@/lib/format";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";
import { buildingsForPlan, homesForPlan, openForPlan, windowOf, WINDOW_LABEL } from "@/lib/units";
import { NewTab } from "@/components/NewTab";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return PLANS.map((plan) => ({ slug: plan.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plan = planBySlug(slug);
  if (!plan) return {};
  return pageMeta({
    title: `${plan.name}: ${plural(plan.beds, "Bedroom")}, ${plural(plan.baths, "Bath")} Apartment`,
    description: `${plan.name} at The New Horizon in San Antonio, TX: ${planSpec(plan)}, from ${money(plan.rent)} a month. ${plan.summary}`,
    path: `/floor-plans/${plan.slug}`,
  });
}

export default async function PlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = planBySlug(slug);
  if (!plan) notFound();
  const { units, now } = await loadUnits();
  const open = openForPlan(units, plan.letter);
  const ready = open.filter((u) => u.status === "available").length;
  const buildings = buildingsForPlan(plan.letter);
  const tour = TOURS[plan.slug];

  const floorPlan = {
    "@context": "https://schema.org",
    "@type": "FloorPlan",
    name: plan.name,
    url: `${SITE.url}/floor-plans/${plan.slug}`,
    description: plan.summary,
    numberOfBedrooms: plan.beds,
    numberOfBathroomsTotal: plan.baths,
    floorSize: { "@type": "QuantitativeValue", value: plan.sqft, unitCode: "FTK" },
    numberOfAvailableAccommodationUnits: ready,
    isPlanForApartment: { "@id": `${SITE.url}/#community` },
  };

  return (
    <div className="wrap">
      <nav className="crumbs page-head" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/floor-plans">Floor plans</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{plan.name}</span>
      </nav>
      <div className="dgrid">
        <div className="stack">
          <div className="o1" style={{ position: "relative" }}>
            <div className="shots" tabIndex={0} role="region" aria-label={`${plan.name} photos. Scroll sideways or use the arrow keys for more.`}>
              {plan.photos.map((photo, i) => (
                <figure key={photo.path}>
                  <GalleryImage path={photo.path} alt={`${photo.caption}, ${plan.name}`} sizes="(min-width: 900px) 600px, 100vw" priority={i === 0} />
                  <figcaption>{photo.caption} · {i + 1} of {plan.photos.length}</figcaption>
                </figure>
              ))}
            </div>
            <SaveButton slug={plan.slug} name={plan.name} />
          </div>

          <section className="card" aria-labelledby="layout-title">
            <h2 id="layout-title">Layout</h2>
            <div style={{ background: "var(--bg)", borderRadius: 16, padding: 14 }}><PlanDiagram plan={plan} /></div>
            <p className="mut small" style={{ marginTop: 10 }}>Illustrative layout sized to {plan.sqft.toLocaleString("en-US")} sq ft. Ask for the measured plan when you visit.</p>
          </section>

          <section className="card" aria-labelledby="tour-title">
            <h2 id="tour-title">Walk through it</h2>
            {tour ? (
              <ConsentEmbed
                provider="Matterport"
                what="the virtual tour"
                title={`${plan.name} virtual tour`}
                allow="fullscreen; xr-spatial-tracking"
                src={`https://my.matterport.com/show/?m=${encodeURIComponent(tour)}&play=1`}
                fallbackHref={`https://my.matterport.com/show/?m=${encodeURIComponent(tour)}`}
              />
            ) : (
              <div className="frame dark"><div><b>3D walkthrough coming soon</b><br /><span className="small">Book an in-person or virtual visit in the meantime.</span></div></div>
            )}
          </section>

          <section className="card" aria-labelledby="features-title">
            <h2 id="features-title">In the home</h2>
            <CheckList items={HOME_FEATURES} />
            <p style={{ marginTop: 14 }}><Link className="link" href="/amenities">Community amenities<Icon name="arrow" size={18} /></Link></p>
          </section>

          <section className="card" aria-labelledby="ready-title">
            <h2 id="ready-title">Move-in ready</h2>
            <p className="mut" style={{ marginBottom: 12 }}>Every home goes through a 49-point inspection before you get the keys, including:</p>
            <ul className="al">{MOVE_IN_CHECKS.map((c) => <li key={c}><Icon name="check" /><span>{c}</span></li>)}</ul>
          </section>
        </div>

        <div className="stack side">
          <header className="dh o2">
            <h1>{plan.name}</h1>
            <p style={{ opacity: 0.78 }}>Plan {plan.letter} · {buildings.length > 1 ? "Buildings" : "Building"} {buildings.join(", ")}</p>
            <div className="g4">
              <div><b>{plan.beds}</b>{plan.beds > 1 ? "beds" : "bed"}</div>
              <div><b>{plan.baths}</b>{plan.baths > 1 ? "baths" : "bath"}</div>
              <div><b>{plan.sqft.toLocaleString("en-US")}</b>sq ft</div>
              <div><b>{homesForPlan(plan.letter)}</b>homes</div>
            </div>
            <p style={{ marginTop: 14, opacity: 0.9 }}>{plan.summary}</p>
          </header>

          <section className="card o3" aria-labelledby="open-title">
            <h2 id="open-title">Open homes</h2>
            {open.length ? (
              <>
                <ul className="opts">
                  {open.map((u) => {
                    const w = windowOf(u, now);
                    return (
                      <li key={u.number}>
                        <Link className="chip" href={`/map?unit=${u.number}`}>
                          <span className={`dot${u.status === "soon" ? " soon" : ""}`} />Unit {u.number} <em>Floor {u.floor} · {w ? WINDOW_LABEL[w].toLowerCase() : ""}</em>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <p className="mut small" style={{ marginTop: 10 }}>Choose a home to see it on the 3D map.</p>
              </>
            ) : (
              <p className="mut">Nothing in this plan is open right now. Join the waitlist and the office will call when one comes up.</p>
            )}
          </section>

          <section className="card o4" aria-labelledby="cost-title">
            <h2 id="cost-title">Monthly cost</h2>
            <div className="cost">
              <div><span>List rent</span><b>{money(plan.rent)}</b></div>
              {CHARGES.map(([label, amount]) => <div key={label} className="mut"><span>{label}</span><span>{money(amount)}</span></div>)}
              <div className="t"><span>About, all in</span><span>{money(plan.rent + EXTRA_MONTHLY)}</span></div>
            </div>
            <p className="mut small" style={{ marginTop: 10 }}>Charges are flat, not metered, based on current leases. Leasing confirms what your lease covers.</p>
          </section>

          <section className="card" aria-labelledby="apply-title">
            <h2 id="apply-title">Before you apply</h2>
            <div className="stack">
              <p><b>Applying</b><br /><span className="mut">Each adult 18+ completes a separate application online. Deposits are quoted after screening.</span></p>
              <p><b>Pets</b><br /><span className="mut">Welcome upon approval, typically $25 a month. <Link href="/pets">See the pet policy</Link>.</span></p>
              <a className="btn ol" href={SITE.applyUrl} target="_blank" rel="noopener noreferrer"><Icon name="doc" />Apply online<NewTab /></a>
            </div>
          </section>

          <div className="sticky-cta">
            <p className="p"><b>{money(plan.rent)}</b> /mo<small>{ready ? `${ready} ready now` : open.length ? `${open.length} opening soon` : "Waitlist open"}</small></p>
            <a className="btn ol" href={SITE.phoneHref} aria-label="Call the leasing office"><Icon name="phone" /></a>
            <Link className="btn go" href={`/visit?plan=${plan.slug}${open.length ? "" : "&mode=waitlist"}`}><Icon name={open.length ? "cal" : "list"} size={18} />{open.length ? "Book a Visit" : "Join waitlist"}</Link>
          </div>
        </div>
      </div>
      <JsonLd data={floorPlan} />
      <JsonLd data={breadcrumbs([["Home", "/"], ["Floor plans", "/floor-plans"], [plan.name, `/floor-plans/${plan.slug}`]])} />
    </div>
  );
}
