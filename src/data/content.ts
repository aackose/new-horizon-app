import type { Photo } from "@/lib/types";
import { SITE } from "./site";

export type IconName =
  | "pool" | "play" | "lock" | "wash" | "box" | "tool" | "car" | "paw" | "bus" | "home"
  | "snow" | "fan" | "check" | "wifi" | "pin";

export const COMMUNITY_AMENITIES: ReadonlyArray<readonly [IconName, string, string]> = [
  ["pool", "2 swimming pools", ""],
  ["play", "Playground", ""],
  ["lock", "Gated entry", ""],
  ["wash", "Shared laundry rooms", "On site, not in the home"],
  ["box", "Package lockers", ""],
  ["tool", "On-call maintenance", ""],
  ["car", "Guest parking", ""],
  ["paw", "Pets welcome", "Leasing confirms breed rules"],
  ["bus", "VIA bus nearby", "Rittiman and Goldfield"],
  ["home", "Clubhouse", ""],
];

export const HOME_FEATURES: ReadonlyArray<readonly [IconName, string, string]> = [
  ["snow", "Central air and heating", ""],
  ["fan", "Ceiling fans", ""],
  ["check", "All-electric kitchen", ""],
  ["check", "Refrigerator", ""],
  ["check", "Dishwasher", ""],
  ["check", "Tile floors", ""],
  ["check", "Walk-in closets", "In select layouts"],
  ["wifi", "Cable and internet", "Flat monthly charge"],
];

export const COMMUNITY_PHOTOS: Photo[] = [
  { path: "amenities/012A2158.jpg", caption: "Pool and lawn" },
  { path: "amenities/012A2243.jpg", caption: "Leasing office" },
  { path: "amenities/012A2209.jpg", caption: "Playground" },
  { path: "amenities/012A2175.jpg", caption: "Laundry room" },
  { path: "amenities/012A2222.jpg", caption: "Pet station" },
  { path: "amenities/012A2258.jpg", caption: "Two-story buildings" },
];

export const GALLERY: ReadonlyArray<{ title: string; photos: Photo[] }> = [
  {
    title: "Community",
    photos: [
      ...COMMUNITY_PHOTOS,
      { path: "amenities/012A2136.jpg", caption: "Pool" },
      { path: "amenities/012A2198.jpg", caption: "Pool with sloped entry" },
      { path: "amenities/012A2139.jpg", caption: "Courtyard and pool" },
      { path: "amenities/012A2274.jpg", caption: "Building exterior" },
    ],
  },
  {
    title: "One-bedroom home",
    photos: [
      { path: "1-bed-1-bath/01a.jpg", caption: "Living room" },
      { path: "1-bed-1-bath/01b.jpg", caption: "Living room" },
      { path: "1-bed-1-bath/04a.jpg", caption: "Bedroom" },
      { path: "1-bed-1-bath/04d.jpg", caption: "Closet" },
      { path: "1-bed-1-bath/04f.jpg", caption: "Vanity" },
      { path: "1-bed-1-bath/04g.jpg", caption: "Bathroom" },
    ],
  },
  {
    title: "Two-bedroom home",
    photos: [
      { path: "2-bed-15-bath/01b.jpg", caption: "Living room" },
      { path: "2-bed-15-bath/01c.jpg", caption: "Living room" },
      { path: "2-bed-15-bath/02a.jpg", caption: "Kitchen" },
      { path: "2-bed-15-bath/02b.jpg", caption: "Kitchen" },
      { path: "2-bed-15-bath/04a.jpg", caption: "Bedroom" },
      { path: "2-bed-15-bath/05a.jpg", caption: "Second bedroom" },
      { path: "2-bed-15-bath/04e.jpg", caption: "Bathroom" },
      { path: "2-bed-15-bath/07c.jpg", caption: "Vanity" },
    ],
  },
];

export const NEARBY: ReadonlyArray<readonly [string, string, string]> = [
  ["Downtown San Antonio", "About 15 min by car", "Downtown San Antonio, TX"],
  ["San Antonio International Airport", "About 14 min by car", "San Antonio International Airport"],
  ["Fort Sam Houston", "Nearby", "Fort Sam Houston, San Antonio, TX"],
  ["San Antonio Botanical Garden", "Nearby", "San Antonio Botanical Garden"],
  ["Alamo Heights", "Shopping and dining", "Alamo Heights, TX"],
];

export const SCHOOLS = ["Camelot Elementary", "Krueger Middle", "Roosevelt High"];

/** Accessibility features the property has confirmed, as [title, detail]. Leave empty until verified on site. */
export const ACCESS_FEATURES: ReadonlyArray<readonly [string, string]> = [];

export const ACCESS_NEEDS = ["Ground-floor home", "Step-free route", "Accessible parking", "Other, I will explain on the call"];

export const MOVE_IN_CHECKS = [
  "Locks rekeyed for every new resident",
  "Every window opens, closes and locks",
  "Each faucet, drain and toilet tested for leaks",
  "Hot water reaching every tap",
  "AC and heat tested, with a fresh filter",
  "Every light, outlet and smoke alarm tested",
  "Every burner, the oven and the fridge checked",
];

export const FAQ: ReadonlyArray<readonly [string, string]> = [
  ["What are the office hours?", "The leasing office is open Monday to Friday 8 AM to 6 PM and Saturday 10 AM to 4 PM. It is closed on Sunday."],
  ["Are pets allowed?", `Pets are welcome upon approval, up to two dogs and two cats per home. A typical pet charge is $25 a month. Breed rules apply, so call ${SITE.phone} with your pet's details.`],
  ["What does it cost each month?", "On top of rent, current leases carry flat monthly charges of about $280: water $100, electric $100, cable and internet $55, trash $15 and pest control $10. They are flat, not metered. Leasing confirms what your lease covers."],
  ["How do I apply?", "Apply online from any floor plan page. Every adult 18 or older who will live in the home fills out a separate application. Deposits vary and are quoted after screening."],
  ["How do I get around from here?", "Rittiman Road connects you to I-35 and Loop 410. Downtown is about 15 minutes by car and the airport about 14. VIA buses stop at Rittiman and Goldfield, and every VIA bus is wheelchair accessible."],
  ["Which homes are accessible?", `Ground-floor homes are marked Floor 1 on the map and in the availability list. If you need accessible parking, a step-free route or a change to your home, call ${SITE.phone} and the leasing team will go through what is possible. You can also add your needs when you book a visit.`],
  ["Is there guest parking?", "Guest parking is available. How much is open depends on the time of day."],
  ["Is there laundry?", "Laundry is in shared rooms on site, not inside the homes."],
  ["Which schools are nearby?", "Nearby schools include Camelot Elementary, Krueger Middle and Roosevelt High."],
  ["How do residents request maintenance?", "Residents send non-emergency requests through the resident portal. On-call maintenance is also available."],
];
