import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { PhotoFigure, Tiles } from "@/components/Lists";
import { PlanCard } from "@/components/PlanCard";
import { COMMUNITY_AMENITIES, COMMUNITY_PHOTOS, FAQ_TOP, NEARBY } from "@/data/content";
import { PLANS } from "@/data/plans";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";

export const revalidate = 300;

// The root page shares a segment with the layout, so the title template does not apply to it.
export const metadata = {
  ...pageMeta({ title: "Apartments for Rent in San Antonio, TX", description: SITE.description, path: "/" }),
  title: { absolute: `${SITE.name} | Apartments for Rent in San Antonio, TX` },
};

export default async function HomePage() {
  const { units, now } = await loadUnits();
  return (
    <>
      <Hero units={units} now={now} />
      <div className="wrap">
        <section className="section" id="floor-plans" aria-labelledby="plans-title">
          <div className="head">
            <h2 id="plans-title">Four floor plans, one to three bedrooms</h2>
            <Link className="link" href="/floor-plans">All floor plans<Icon name="arrow" size={18} /></Link>
          </div>
          <div className="grid">
            {PLANS.map((plan) => <PlanCard key={plan.slug} plan={plan} units={units} />)}
          </div>
        </section>

        <section className="section" aria-labelledby="map-title">
          <div className="band">
            <h2 id="map-title">Walk the grounds before you visit</h2>
            <p>Every building, every home and what is open right now, in a 3D model you can turn, zoom and tap.</p>
            <div className="cta">
              <Link href="/map" className="btn go"><Icon name="cube" />Open the 3D map</Link>
              <Link href="/availability" className="btn glass"><Icon name="list" />See the list</Link>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="photos-title">
          <div className="head">
            <h2 id="photos-title">Around the community</h2>
            <Link className="link" href="/gallery">Gallery<Icon name="arrow" size={18} /></Link>
          </div>
          <div className="strip" tabIndex={0} role="region" aria-label="Community photos. Scroll sideways or use the arrow keys for more.">
            {COMMUNITY_PHOTOS.map((photo) => <PhotoFigure key={photo.path} photo={photo} sizes="300px" />)}
          </div>
        </section>

        <section className="section" aria-labelledby="amenities-title">
          <div className="head">
            <h2 id="amenities-title">What is here</h2>
            <Link className="link" href="/amenities">Amenities<Icon name="arrow" size={18} /></Link>
          </div>
          <Tiles items={COMMUNITY_AMENITIES} />
        </section>

        <section className="section cols2" aria-label="Neighborhood and questions">
          <div className="card">
            <h2>Close to what you need</h2>
            <ul className="al">
              {NEARBY.map(([name, detail]) => (
                <li key={name}><Icon name="pin" /><span>{name}<small>{detail}</small></span></li>
              ))}
            </ul>
            <p style={{ marginTop: 14 }}><Link className="link" href="/neighborhood">Neighborhood and getting around<Icon name="arrow" size={18} /></Link></p>
          </div>
          <div className="card">
            <h2>Common questions</h2>
            <div className="stack">
              {FAQ_TOP.map(([q, a]) => (
                <div key={q}><b>{q}</b><p className="mut">{a}</p></div>
              ))}
            </div>
            <p style={{ marginTop: 14 }}><Link className="link" href="/faq">All questions<Icon name="arrow" size={18} /></Link></p>
          </div>
        </section>

        <section className="section" aria-labelledby="visit-title">
          <div className="band">
            <h2 id="visit-title">Come see it in person</h2>
            <p>Pick a day and time and the leasing team will walk you through the homes that fit. {SITE.hours}.</p>
            <div className="cta">
              <Link href="/visit" className="btn go"><Icon name="cal" />Book a Visit</Link>
              <a href={SITE.phoneHref} className="btn glass"><Icon name="phone" />Call {SITE.phone}</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
