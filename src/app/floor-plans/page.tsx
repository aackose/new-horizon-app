import { JsonLd } from "@/components/JsonLd";
import { PlanCard } from "@/components/PlanCard";
import { PLANS } from "@/data/plans";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { loadUnits } from "@/lib/server";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Floor Plans",
  description: "One, two and three bedroom apartment floor plans at The New Horizon in San Antonio, TX, from 630 to 1,180 square feet, with rent and current availability.",
  path: "/floor-plans",
});

export default async function FloorPlansPage() {
  const { units } = await loadUnits();
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Floor plans</h1>
        <p>Four layouts from 630 to 1,180 square feet. Each shows list rent, the all-in monthly estimate and what is open right now.</p>
      </header>
      <section className="section" aria-label="All floor plans">
        <div className="grid">
          {PLANS.map((plan, i) => <PlanCard key={plan.slug} plan={plan} units={units} priority={i < 2} />)}
        </div>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Floor plans", "/floor-plans"]])} />
    </div>
  );
}
