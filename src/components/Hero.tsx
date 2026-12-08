import Link from "next/link";
import { planByLetter } from "@/data/plans";
import { SITE } from "@/data/site";
import type { MoveWindow, Unit } from "@/lib/types";
import { countByWindow, sortOpen, windowOf, WINDOW_LABEL } from "@/lib/units";
import { GalleryImage } from "./GalleryImage";
import { Greeting } from "./Greeting";
import { Icon } from "./Icon";
import { MotionToggle } from "./MotionToggle";

const COUNT_TILES: ReadonlyArray<readonly [MoveWindow, string, string]> = [
  ["now", "Ready now", "now"],
  ["30", "Within 30 days", "soon"],
  ["60", "31 to 60 days", "soon"],
  ["tbd", "Date to confirm", ""],
];

export function Hero({ units, now }: { units: readonly Unit[]; now: Date }) {
  const counts = countByWindow(units, now);
  const open = sortOpen(units);
  const ticker = open.map((u) => {
    const plan = planByLetter(u.plan);
    const window = windowOf(u, now);
    return { number: u.number, soon: u.status !== "available", text: `Unit ${u.number} · ${plan.name} · ${window ? WINDOW_LABEL[window].toLowerCase() : ""}` };
  });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="bg">
        <GalleryImage path="amenities/012A2158.jpg" alt="" sizes="100vw" priority />
      </div>
      <div className="wrap inner">
        <p className="eyebrow"><span className="pulse" aria-hidden="true" /><Greeting /></p>
        <h1 id="hero-title">One of these doors is <em>yours.</em></h1>
        <p className="lede">
          {counts.now} homes at {SITE.name} are ready to move into today, and {open.length - counts.now} more are opening soon.
          Tell us how you live and we will show you the ones that fit. Apartments for rent in San Antonio, TX.
        </p>
        <div className="cta">
          <Link href="/find-my-match" className="btn go"><Icon name="spark" />Find my match</Link>
          <Link href="/map" className="btn glass"><Icon name="cube" />Fly over the community</Link>
        </div>
        <p className="beds">
          <span>I need</span>
          {[1, 2, 3].map((n) => (
            <Link key={n} href={`/find-my-match?beds=${n}`}>{n} {n === 1 ? "bedroom" : "bedrooms"}</Link>
          ))}
        </p>
        <nav className="counts" aria-label="Homes by move-in date">
          {COUNT_TILES.map(([key, label, tone]) => (
            <Link key={key} className={tone} href={`/availability?when=${key}`}>
              <b>{counts[key]}</b>
              {label}
            </Link>
          ))}
        </nav>
        {ticker.length > 0 && (
          <div className="ticker" aria-label="Open homes">
            <div className="track">
              {[0, 1].map((copy) =>
                ticker.map((t) => (
                  <Link key={`${copy}-${t.number}`} href={`/map?unit=${t.number}`} aria-hidden={copy === 1 ? true : undefined} tabIndex={copy === 1 ? -1 : undefined}>
                    <span className={`dot${t.soon ? " soon" : ""}`} />
                    {t.text}
                  </Link>
                )),
              )}
            </div>
          </div>
        )}
        <div className="hero-foot">
          <MotionToggle />
          <a href="#floor-plans" className="scroll-cue" aria-label="Skip to floor plans"><Icon name="down" size={26} /></a>
        </div>
      </div>
    </section>
  );
}
