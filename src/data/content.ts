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
      { path: "/photos/one-bedroom/living-room.jpg", caption: "Living room, virtually staged" },
      { path: "/photos/one-bedroom/bedroom.jpg", caption: "Bedroom, virtually staged" },
      { path: "/photos/one-bedroom/kitchen.jpg", caption: "Kitchen, virtually staged" },
      { path: "/photos/one-bedroom/dining.jpg", caption: "Dining area, virtually staged" },
      { path: "/photos/one-bedroom/bathroom.jpg", caption: "Bathroom vanity, virtually staged" },
      { path: "/photos/one-bedroom/closet.jpg", caption: "Closet, virtually staged" },
    ],
  },
  {
    title: "Two-bedroom home",
    photos: [
      { path: "/photos/two-bedroom/living-room-kitchen.jpg", caption: "Living room, virtually staged" },
      { path: "/photos/two-bedroom/living-room.jpg", caption: "Living room, virtually staged" },
      { path: "2-bed-15-bath/02a.jpg", caption: "Kitchen" },
      { path: "/photos/two-bedroom/kitchen-sink.jpg", caption: "Kitchen, virtually staged" },
      { path: "/photos/two-bedroom/bedroom.jpg", caption: "Bedroom, virtually staged" },
      { path: "/photos/two-bedroom/bedroom-2.jpg", caption: "Second bedroom, virtually staged" },
      { path: "/photos/two-bedroom/bathroom.jpg", caption: "Bathroom, virtually staged" },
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

export const SCHOOLS = ["Camelot Elementary", "Krueger Middle", "Roosevelt High", "SETA Design and Technology Academy (grades 6 to 12)", "St. Philip's College"];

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

export const PET_POLICY: ReadonlyArray<readonly [string, string]> = [
  ["Pets welcome upon approval", "Cats and dogs are welcome once the leasing office approves them."],
  ["Up to two dogs and two cats", "That is the limit per apartment, subject to approval."],
  ["Breed restrictions apply", "There is a restricted dog breed list and a small-breed restriction list. Both are checked during your application."],
  ["Typical pet charge", "About $25 a month on current leases. Leasing confirms the charge for your pet."],
  ["Call for details", `Tell the office your pet's breed and weight at ${SITE.phone} before you apply.`],
];

export interface FaqGroup {
  id: string;
  title: string;
  items: ReadonlyArray<readonly [string, string]>;
}

export const FAQ_GROUPS: ReadonlyArray<FaqGroup> = [
  {
    id: "office",
    title: "Location and leasing office",
    items: [
      ["Where is The New Horizon located?", `${SITE.address}. It is close to downtown San Antonio, shopping and major roads.`],
      ["What are the office hours?", "The leasing office is open Monday to Friday 8 AM to 6 PM and Saturday 10 AM to 4 PM. It is closed on Sunday."],
      ["How do I contact the leasing office?", `Call ${SITE.phone} during office hours. TTY users can dial 711. You can also request a visit on this site and the office will call you.`],
      ["How do I book a tour?", "Use Book a Visit to pick a floor plan, a day and a time, in person or virtual. The office calls to confirm."],
    ],
  },
  {
    id: "cost",
    title: "Rent, bills and applying",
    items: [
      ["Are utilities included with rent?", "The community advertises all bills included. Current leases carry flat monthly charges of about $280 on top of rent: water $100, electric $100, cable and internet $55, trash $15 and pest control $10. They are flat, not metered. Exactly what your lease covers is confirmed during leasing."],
      ["Do the apartments include internet and cable?", "Yes. High-speed internet and cable service come with the home, and many homes are cable-ready. On current leases they appear as one flat monthly charge."],
      ["How do I apply?", "Apply online from any floor plan page. Every adult 18 or older who will live in the home fills out a separate application. Deposits vary and are quoted after screening."],
      ["Are there any specials right now?", `No specials are listed at the moment. Call ${SITE.phone} to ask what is coming up.`],
    ],
  },
  {
    id: "homes",
    title: "The homes",
    items: [
      ["Which floor plans are available, and how large are they?", "Four plans: The Elm (1 bed, 1 bath, 630 sq ft), The Ash (2 bed, 1.5 bath, 860 sq ft), The Oak (2 bed, 1.5 bath, 930 sq ft) and The Pine (3 bed, 2 bath, 1,180 sq ft). Availability changes often."],
      ["What is inside each apartment?", "An all-electric kitchen with a refrigerator and dishwasher, tile floors, ceiling fans, and central air and heat. Select homes have walk-in closets and renovated interiors."],
      ["Is there laundry?", "Yes. Laundry is in shared rooms on site, not inside the homes."],
      ["Which homes are accessible?", `Ground-floor homes are marked Floor 1 on the map and in the availability list. If you need accessible parking, a step-free route or a change to your home, call ${SITE.phone} and the leasing team will go through what is possible. You can also add your needs when you book a visit.`],
      ["How do I know a home is ready when I move in?", "Every home goes through a 49-point inspection before you get the keys, covering locks, windows, plumbing, hot water, air conditioning, electrical and appliances."],
    ],
  },
  {
    id: "pets",
    title: "Pets",
    items: [
      ["Are the apartments pet-friendly?", "Yes. Cats and dogs are welcome with approval. Breed restrictions apply and are confirmed during the application."],
      ["How many pets can I have?", "Up to two dogs and up to two cats per apartment, subject to approval."],
      ["Are there dog breed restrictions?", `Yes. There is a restricted breed list and a small-breed restriction list. Call ${SITE.phone} with your pet's details before you apply.`],
      ["Is there a pet charge?", "A typical pet charge is about $25 a month. Leasing confirms the amount for your pet."],
    ],
  },
  {
    id: "community",
    title: "Community and amenities",
    items: [
      ["What amenities does the community have?", "Two swimming pools, a playground, gated access, guest parking, laundry rooms, package lockers and on-call maintenance, with shopping, freeways and public transit close by."],
      ["Is there a pool?", "Yes, there are two. Pool availability and seasonal hours can vary."],
      ["Is the community gated?", "Yes. Entry details are given at move-in."],
      ["Is guest parking available?", "Yes. How much is open depends on occupancy and the time of day."],
      ["How do package deliveries work?", "Carriers leave packages in the package lockers. Delivery timing and locker space can vary."],
      ["How do residents request maintenance?", "Residents send non-emergency requests through the resident portal. On-call maintenance is available for urgent problems."],
    ],
  },
  {
    id: "around",
    title: "Getting around and schools",
    items: [
      ["Is public transportation close by?", "Yes. VIA buses stop nearby at Rittiman and Goldfield, and every VIA bus is wheelchair accessible."],
      ["How do I get around by car?", "Rittiman Road connects you to I-35 and Loop 410. Downtown is about 15 minutes away and the airport about 14."],
      ["Which schools are nearby?", "Camelot Elementary, Krueger Middle, Roosevelt High and SETA Design and Technology Academy (grades 6 to 12). St. Philip's College is also close. Confirm attendance zones with the school district."],
    ],
  },
  {
    id: "site",
    title: "Using this website",
    items: [
      ["How current is the availability shown here?", "The list and the 3D map refresh every minute from the leasing data. Homes can be taken quickly, so the office confirms before you plan around one."],
      ["Does this site use cookies?", "Only what it needs to work. Saved plans and visit requests are kept on your own device. Maps and virtual tours come from Google and Matterport and load only if you allow them. See the Cookie Policy for the full list."],
      ["Can I get a brochure?", "Yes. The e-brochure page lets you pick floor plans, then print it, save it as a PDF, or send the link by email or text."],
    ],
  },
];

/** Every question and answer, flattened. */
export const FAQ: ReadonlyArray<readonly [string, string]> = FAQ_GROUPS.flatMap((g) => g.items);

/** The three questions shown on the home page. */
export const FAQ_TOP: ReadonlyArray<readonly [string, string]> = [FAQ_GROUPS[1].items[0], FAQ_GROUPS[3].items[0], FAQ_GROUPS[1].items[2]];
