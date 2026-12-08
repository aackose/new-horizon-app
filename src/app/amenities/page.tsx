import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PhotoFigure, Tiles } from "@/components/Lists";
import { COMMUNITY_AMENITIES, COMMUNITY_PHOTOS, HOME_FEATURES } from "@/data/content";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Amenities",
  description: "Two swimming pools, a playground, gated entry, on-site laundry, package lockers and pet-friendly homes at The New Horizon apartments in San Antonio, TX.",
  path: "/amenities",
});

export default function AmenitiesPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Amenities</h1>
        <p>What you get in the community and inside every home.</p>
      </header>
      <section className="section" aria-labelledby="community-title">
        <div className="head"><h2 id="community-title">In the community</h2></div>
        <Tiles items={COMMUNITY_AMENITIES} />
      </section>
      <section className="section" aria-labelledby="home-title">
        <div className="head"><h2 id="home-title">In your home</h2></div>
        <Tiles items={HOME_FEATURES} />
      </section>
      <section className="section" aria-labelledby="see-title">
        <div className="head"><h2 id="see-title">See it</h2><Link className="link" href="/gallery">Full gallery</Link></div>
        <div className="photo-grid">
          {COMMUNITY_PHOTOS.map((photo) => <PhotoFigure key={photo.path} photo={photo} sizes="(min-width: 900px) 280px, 50vw" />)}
        </div>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Amenities", "/amenities"]])} />
    </div>
  );
}
