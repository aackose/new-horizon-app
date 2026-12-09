import type { Plan } from "@/lib/types";

/** Room layouts are illustrative, sized to each plan's square footage. Replace with measured plans. */
export const PLANS: Plan[] = [
  {
    slug: "the-elm", letter: "A", name: "The Elm", beds: 1, baths: 1, sqft: 630, rent: 1090,
    summary: "A one-bedroom home with a separate living room, an all-electric kitchen and a closet off the bedroom.",
    photos: [
      { path: "/photos/one-bedroom/living-room.jpg", caption: "Living room, virtually staged" },
      { path: "/photos/one-bedroom/bedroom.jpg", caption: "Bedroom, virtually staged" },
      { path: "/photos/one-bedroom/kitchen.jpg", caption: "Kitchen, virtually staged" },
      { path: "/photos/one-bedroom/dining.jpg", caption: "Dining area, virtually staged" },
      { path: "/photos/one-bedroom/bathroom.jpg", caption: "Bathroom vanity, virtually staged" },
      { path: "/photos/one-bedroom/closet.jpg", caption: "Closet, virtually staged" },
      { path: "amenities/012A2136.jpg", caption: "Pool" },
    ],
    rooms: [
      { label: "Living", kind: "living", x: 0, y: 0, w: 16, h: 13 },
      { label: "Kitchen & dining", kind: "kitchen", x: 0, y: 13, w: 16, h: 8 },
      { label: "Bedroom", kind: "bed", x: 16, y: 0, w: 14, h: 13 },
      { label: "Bath", kind: "bath", x: 16, y: 13, w: 8, h: 8 },
      { label: "Closet", kind: "closet", x: 24, y: 13, w: 6, h: 8 },
    ],
  },
  {
    slug: "the-ash", letter: "C", name: "The Ash", beds: 2, baths: 1.5, sqft: 860, rent: 1195,
    summary: "A two-bedroom home with a full bath, a half bath for guests and an open kitchen and dining area.",
    photos: [
      { path: "/photos/two-bedroom/living-room-kitchen.jpg", caption: "Living room, 2-bedroom home, virtually staged" },
      { path: "/photos/two-bedroom/kitchen-sink.jpg", caption: "Kitchen, virtually staged" },
      { path: "/photos/two-bedroom/bedroom.jpg", caption: "Bedroom, virtually staged" },
      { path: "/photos/two-bedroom/bathroom.jpg", caption: "Bathroom, virtually staged" },
      { path: "amenities/012A2198.jpg", caption: "Pool" },
    ],
    rooms: [
      { label: "Living", kind: "living", x: 0, y: 0, w: 16, h: 13.5 },
      { label: "Kitchen & dining", kind: "kitchen", x: 0, y: 13.5, w: 16, h: 8 },
      { label: "Bedroom 1", kind: "bed", x: 16, y: 0, w: 13, h: 13.5 },
      { label: "Bedroom 2", kind: "bed", x: 29, y: 0, w: 11, h: 13.5 },
      { label: "Bath", kind: "bath", x: 16, y: 13.5, w: 8, h: 8 },
      { label: "Half bath", kind: "bath", x: 24, y: 13.5, w: 5, h: 8 },
      { label: "Closet", kind: "closet", x: 29, y: 13.5, w: 11, h: 8 },
    ],
  },
  {
    slug: "the-oak", letter: "B", name: "The Oak", beds: 2, baths: 1.5, sqft: 930, rent: 1325,
    summary: "The larger two-bedroom home, with a walk-in closet, a full bath and a half bath.",
    photos: [
      { path: "/photos/two-bedroom/living-room.jpg", caption: "Living room, 2-bedroom home, virtually staged" },
      { path: "2-bed-15-bath/02a.jpg", caption: "Kitchen" },
      { path: "/photos/two-bedroom/bedroom-2.jpg", caption: "Bedroom, virtually staged" },
      { path: "2-bed-15-bath/07c.jpg", caption: "Vanity" },
      { path: "amenities/012A2139.jpg", caption: "Courtyard and pool" },
    ],
    rooms: [
      { label: "Living", kind: "living", x: 0, y: 0, w: 17, h: 14 },
      { label: "Kitchen & dining", kind: "kitchen", x: 0, y: 14, w: 17, h: 9 },
      { label: "Bedroom 1", kind: "bed", x: 17, y: 0, w: 12, h: 14 },
      { label: "Bedroom 2", kind: "bed", x: 29, y: 0, w: 11, h: 14 },
      { label: "Bath", kind: "bath", x: 17, y: 14, w: 8, h: 9 },
      { label: "Half bath", kind: "bath", x: 25, y: 14, w: 5, h: 9 },
      { label: "Walk-in closet", kind: "closet", x: 30, y: 14, w: 10, h: 9 },
    ],
  },
  {
    slug: "the-pine", letter: "D", name: "The Pine", beds: 3, baths: 2, sqft: 1180, rent: 1630,
    summary: "The three-bedroom home, with two full baths and the most space in the community.",
    photos: [
      { path: "amenities/012A2274.jpg", caption: "Community buildings" },
      { path: "/photos/two-bedroom/kitchen.jpg", caption: "Kitchen finishes, shown in a 2-bedroom home, virtually staged" },
      { path: "amenities/012A2158.jpg", caption: "Pool and lawn" },
      { path: "amenities/012A2209.jpg", caption: "Playground" },
    ],
    rooms: [
      { label: "Living", kind: "living", x: 0, y: 0, w: 18, h: 14 },
      { label: "Kitchen & dining", kind: "kitchen", x: 0, y: 14, w: 18, h: 9.5 },
      { label: "Bedroom 1", kind: "bed", x: 18, y: 0, w: 12, h: 14 },
      { label: "Bedroom 2", kind: "bed", x: 30, y: 0, w: 10, h: 14 },
      { label: "Bedroom 3", kind: "bed", x: 40, y: 0, w: 10, h: 14 },
      { label: "Bath 1", kind: "bath", x: 18, y: 14, w: 8, h: 9.5 },
      { label: "Bath 2", kind: "bath", x: 26, y: 14, w: 7, h: 9.5 },
      { label: "Closets", kind: "closet", x: 33, y: 14, w: 17, h: 9.5 },
    ],
  },
];

export const planBySlug = (slug: string): Plan | undefined => PLANS.find((p) => p.slug === slug);
export const planByLetter = (letter: string): Plan => PLANS.find((p) => p.letter === letter) ?? PLANS[0];
