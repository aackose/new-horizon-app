import { COMMUNITY_AMENITIES, FAQ, HOME_FEATURES, PET_POLICY } from "@/data/content";
import { PLANS } from "@/data/plans";
import { CHARGES, EXTRA_MONTHLY, SITE } from "@/data/site";
import { money } from "@/lib/format";
import { loadUnits } from "@/lib/server";
import { countByWindow, openForPlan } from "@/lib/units";

export const revalidate = 300;

/** A plain-text summary of the community for AI assistants, following the llms.txt convention. */
export async function GET() {
  const { units, now, availability } = await loadUnits();
  const counts = countByWindow(units, now);
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.legalName} is a ${SITE.totalHomes}-home apartment community at ${SITE.address}. One, two and three bedroom homes, two pools, a playground and gated entry. Managed by ${SITE.manager}.`,
    "",
    `Leasing office: ${SITE.phone} (TTY ${SITE.tty}). Hours: ${SITE.hours}.`,
    `Availability as of ${availability.updatedAt}: ${counts.now} homes ready now, ${counts["30"]} within 30 days, ${counts["60"]} in 31 to 60 days, ${counts.tbd} with a date to confirm. Availability changes often; the leasing office confirms.`,
    "",
    "## Floor plans",
    ...PLANS.map((p) => {
      const open = openForPlan(units, p.letter);
      const ready = open.filter((u) => u.status === "available").length;
      return `- [${p.name}](${SITE.url}/floor-plans/${p.slug}): ${p.beds} bed, ${p.baths} bath, ${p.sqft} sq ft. List rent ${money(p.rent)} a month, about ${money(p.rent + EXTRA_MONTHLY)} with flat monthly charges. ${ready} ready now, ${open.length - ready} opening soon.`;
    }),
    "",
    "## Monthly charges",
    `Flat, not metered, on current leases: ${CHARGES.map(([label, amount]) => `${label.toLowerCase()} ${money(amount)}`).join(", ")}. About ${money(EXTRA_MONTHLY)} in total. Leasing confirms what a lease covers.`,
    "",
    "## Amenities",
    `Community: ${COMMUNITY_AMENITIES.map(([, title]) => title).join(", ")}.`,
    `Homes: ${HOME_FEATURES.map(([, title]) => title).join(", ")}.`,
    "",
    "## Pets",
    PET_POLICY.map(([title, text]) => `${title}: ${text}`).join(" "),
    "",
    "## Pages",
    `- [Available homes](${SITE.url}/availability): every home that is open now or opening soon, with filters`,
    `- [3D community map](${SITE.url}/map): interactive model of all 15 buildings`,
    `- [Find my match](${SITE.url}/find-my-match): ranks open homes by move date, bedrooms, budget and preferences`,
    `- [Amenities](${SITE.url}/amenities)`,
    `- [Neighborhood and getting around](${SITE.url}/neighborhood)`,
    `- [Photo gallery](${SITE.url}/gallery)`,
    `- [Book a Visit](${SITE.url}/visit): in person or virtual`,
    `- [E-brochure](${SITE.url}/brochure): printable summary of plans and amenities`,
    `- [Pet policy](${SITE.url}/pets)`,
    `- [Help and contact](${SITE.url}/help)`,
    `- [Web accessibility](${SITE.url}/accessibility), [Privacy Policy](${SITE.url}/privacy), [Equal Housing Opportunity](${SITE.url}/fair-housing)`,
    `- [Apply online](${SITE.applyUrl})`,
    "",
    "## Frequently asked questions",
    ...FAQ.flatMap(([question, answer]) => [`### ${question}`, answer, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
  });
}
