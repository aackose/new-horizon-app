import type { Metadata } from "next";
import { GALLERY_ROOT, SITE } from "@/data/site";

export const SHARE_IMAGE = `${GALLERY_ROOT}amenities/012A2158.jpg`;

/** Per-page metadata with a canonical URL and matching social preview. */
export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: `${title} | ${SITE.name}`,
      description,
      images: [{ url: SHARE_IMAGE, alt: "Pool and lawn at The New Horizon apartments in San Antonio, TX" }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [SHARE_IMAGE] },
  };
}

export const NAV: ReadonlyArray<readonly [string, string]> = [
  ["/floor-plans", "Floor plans"],
  ["/availability", "Availability"],
  ["/map", "3D map"],
  ["/amenities", "Amenities"],
  ["/neighborhood", "Neighborhood"],
  ["/gallery", "Gallery"],
  ["/faq", "FAQ"],
  ["/help", "Help"],
];

/** The short list shown in the header. Everything else is reachable from Help and the footer. */
export const HEADER_NAV: ReadonlyArray<readonly [string, string]> = [
  ["/floor-plans", "Floor plans"],
  ["/availability", "Availability"],
  ["/map", "3D map"],
  ["/amenities", "Amenities"],
  ["/neighborhood", "Neighborhood"],
  ["/help", "Help"],
];

export const LEGAL_NAV: ReadonlyArray<readonly [string, string]> = [
  ["/disclaimer", "Disclaimer"],
  ["/accessibility", "Web Accessibility"],
  ["/cookies", "Cookie Policy"],
  ["/privacy", "Privacy Policy"],
];

export function breadcrumbs(items: ReadonlyArray<readonly [string, string]>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE.url}${path}` })),
  };
}
