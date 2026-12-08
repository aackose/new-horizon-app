import Link from "next/link";
import { EXTRA_MONTHLY } from "@/data/site";
import { money, plural } from "@/lib/format";
import type { Plan, Unit } from "@/lib/types";
import { openForPlan } from "@/lib/units";
import { GalleryImage } from "./GalleryImage";
import { Icon } from "./Icon";
import { SaveButton } from "./SaveButton";

export function AvailabilityTags({ plan, units }: { plan: Plan; units: readonly Unit[] }) {
  const open = openForPlan(units, plan.letter);
  const ready = open.filter((u) => u.status === "available").length;
  const soon = open.length - ready;
  if (!open.length) return <span className="tag">Join the waitlist</span>;
  return (
    <>
      {ready > 0 && <span className="tag a"><span className="dot" />{ready} ready now</span>}
      {soon > 0 && <span className="tag s"><span className="dot soon" />{soon} opening soon</span>}
    </>
  );
}

export function PlanCard({ plan, units, priority = false }: { plan: Plan; units: readonly Unit[]; priority?: boolean }) {
  const photo = plan.photos[0];
  return (
    <article className="pc">
      <Link href={`/floor-plans/${plan.slug}`} className="pc-link">
        <div className="media">
          <GalleryImage path={photo.path} alt={`${photo.caption}, ${plan.name}`} sizes="(min-width: 900px) 280px, 100vw" priority={priority} />
          <h3 className="nm">{plan.name}</h3>
        </div>
        <div className="body">
          <p className="facts">
            <span><Icon name="bed" size={17} />{plural(plan.beds, "bed")}</span>
            <span><Icon name="bath" size={17} />{plural(plan.baths, "bath")}</span>
            <span><Icon name="area" size={17} />{plan.sqft.toLocaleString("en-US")} sq ft</span>
          </p>
          <div className="prow">
            <p className="price"><b>{money(plan.rent)}</b> /mo<small>Rent · about {money(plan.rent + EXTRA_MONTHLY)} all in</small></p>
            <p className="tags"><AvailabilityTags plan={plan} units={units} /></p>
          </div>
        </div>
      </Link>
      <SaveButton slug={plan.slug} name={plan.name} />
    </article>
  );
}
