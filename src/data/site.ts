import type { PlanLetter } from "@/lib/types";

export const SITE = {
  name: "The New Horizon",
  legalName: "The New Horizon Apartments",
  tagline: "Apartments for rent in San Antonio, TX",
  description:
    "Experience elevated living at our pet-friendly apartments for rent in San Antonio, TX, with renovated interiors, pools, a playground, and easy access to downtown.",
  /** Canonical origin. Server-side only: NEXT_PUBLIC_SITE_URL, else the Vercel production URL. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  phone: "210-600-4002",
  phoneHref: "tel:+12106004002",
  tty: "711",
  street: "4848 Goldfield Drive",
  city: "San Antonio",
  region: "TX",
  postalCode: "78218",
  address: "4848 Goldfield Drive, San Antonio, TX 78218",
  applyUrl: "https://www.bluemoonforms.com/application/index/115028",
  residentPortalUrl: "https://newhorizon.residentportal.com/",
  manager: "Oak Leaf Management",
  /** Date the privacy, cookie and accessibility pages were last revised. */
  policyDate: "December 8, 2026",
  hours: "Mon to Fri 8 AM to 6 PM · Sat 10 AM to 4 PM · Closed Sun",
  totalHomes: 204,
  totalBuildings: 15,
} as const;

export const GALLERY_ROOT =
  "https://media.apts247.info/29/29d598249fff44c99f360f304c40823b/galleries/community/";

/** Buildings in unit-number order: [building, plan, homes]. Units number 1 to 204 in this order. */
export const BUILDINGS: ReadonlyArray<readonly [number, PlanLetter, number]> = [
  [1, "C", 24], [2, "C", 12], [3, "B", 14], [4, "B", 8], [5, "B", 12],
  [6, "B", 8], [7, "C", 12], [8, "D", 12], [9, "A", 24], [10, "B", 10],
  [11, "A", 20], [12, "B", 12], [13, "D", 10], [14, "C", 16], [15, "B", 10],
];

/** Schematic site layout for the 3D model: [building, x, y, orientation]. */
export const POSITIONS: ReadonlyArray<readonly [number, number, number, "h" | "v"]> = [
  [1, 150, 20, "h"], [2, 712, 20, "h"], [3, 1022, 20, "h"],
  [4, 1385, 20, "v"], [5, 1385, 224, "v"], [6, 1385, 492, "v"], [7, 1385, 696, "v"],
  [11, 190, 190, "h"], [8, 690, 190, "h"], [10, 190, 560, "h"], [12, 480, 560, "h"],
  [9, 140, 880, "h"],
  [13, 15, 150, "v"], [14, 15, 386, "v"], [15, 15, 718, "v"],
];

/** Flat monthly charges on current leases, added to list rent for the all-in cost. */
export const CHARGES: ReadonlyArray<readonly [string, number]> = [
  ["Water", 100], ["Electric", 100], ["Cable and internet", 55], ["Trash", 15], ["Pest control", 10],
];

export const EXTRA_MONTHLY = CHARGES.reduce((sum, [, amount]) => sum + amount, 0);

/** Matterport model ID per plan slug. Empty shows a "coming soon" panel. */
export const TOURS: Record<string, string> = { "the-elm": "", "the-ash": "", "the-oak": "", "the-pine": "" };
