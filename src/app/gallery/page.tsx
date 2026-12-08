import { JsonLd } from "@/components/JsonLd";
import { PhotoFigure } from "@/components/Lists";
import { GALLERY } from "@/data/content";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Photo Gallery",
  description: "Photos of The New Horizon apartments in San Antonio, TX: the pools, playground and grounds, plus one and two bedroom interiors.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Photo gallery</h1>
        <p>The grounds, the pools and inside the homes.</p>
      </header>
      {GALLERY.map((group) => (
        <section key={group.title} className="section" aria-label={group.title}>
          <div className="head"><h2>{group.title}</h2></div>
          <div className="photo-grid">
            {group.photos.map((photo) => <PhotoFigure key={photo.path} photo={photo} sizes="(min-width: 900px) 280px, 50vw" />)}
          </div>
        </section>
      ))}
      <JsonLd data={breadcrumbs([["Home", "/"], ["Gallery", "/gallery"]])} />
    </div>
  );
}
