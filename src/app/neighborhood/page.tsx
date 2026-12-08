import Link from "next/link";
import { ConsentEmbed } from "@/components/ConsentEmbed";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ACCESS_FEATURES, NEARBY, SCHOOLS } from "@/data/content";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Neighborhood and Getting Around",
  description: "The New Horizon is at 4848 Goldfield Drive in San Antonio, TX, about 15 minutes from downtown, with I-35, Loop 410 and VIA bus stops close by.",
  path: "/neighborhood",
});

const directionsTo = (mode: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}&travelmode=${mode}`;
const directionsFrom = (place: string) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(SITE.address)}&destination=${encodeURIComponent(place)}`;

export default function NeighborhoodPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Neighborhood and getting around</h1>
        <p>{SITE.address}. About 15 minutes from downtown San Antonio.</p>
      </header>
      <div className="section cols2" style={{ alignItems: "start" }}>
        <section className="card" aria-labelledby="map-title">
          <h2 id="map-title">Where we are</h2>
          <ConsentEmbed
            provider="Google Maps"
            what="the map"
            title={`Map showing ${SITE.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`}
            fallbackHref={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`}
          />
          <p className="lab">Directions here</p>
          <div className="go3">
            <a href={directionsTo("driving")} target="_blank" rel="noopener noreferrer" aria-label="Driving directions (opens Google Maps in a new tab)"><Icon name="car" /><span className="lbl">Drive<Icon name="external" size={13} /></span></a>
            <a href={directionsTo("transit")} target="_blank" rel="noopener noreferrer" aria-label="Transit directions (opens Google Maps in a new tab)"><Icon name="bus" /><span className="lbl">Transit<Icon name="external" size={13} /></span></a>
            <a href={directionsTo("walking")} target="_blank" rel="noopener noreferrer" aria-label="Walking directions (opens Google Maps in a new tab)"><Icon name="walk" /><span className="lbl">Walk<Icon name="external" size={13} /></span></a>
          </div>
        </section>

        <section className="card" aria-labelledby="around-title">
          <h2 id="around-title">Getting around</h2>
          <div className="hl"><Icon name="car" /><div><b>By car</b><span>Rittiman Road connects you to I-35 and Loop 410. Most errands here are easiest by car.</span></div></div>
          <div className="hl"><Icon name="bus" /><div><b>By bus</b><span>VIA stops nearby at Rittiman and Goldfield. Every VIA bus is wheelchair accessible.</span></div></div>
          <div className="hl"><Icon name="access" /><div><b>Paratransit</b><span>VIAtrans offers shared rides for riders with disabilities who qualify.</span></div></div>
          <p className="lab">Travel time from home</p>
          <ul className="pl">
            {NEARBY.map(([name, detail, query]) => (
              <li key={name}>
                <a href={directionsFrom(query)} target="_blank" rel="noopener noreferrer" aria-label={`Directions from ${SITE.name} to ${name} (opens Google Maps in a new tab)`}>
                  <Icon name="pin" /><span>{name}<small>{detail}</small></span><Icon name="external" size={18} className="g" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="schools-title">
          <h2 id="schools-title">Schools nearby</h2>
          <ul className="al">{SCHOOLS.map((s) => <li key={s}><Icon name="check" /><span>{s}</span></li>)}</ul>
          <p className="mut small" style={{ marginTop: 10 }}>Confirm attendance zones with the school district.</p>
        </section>

        <section className="card" aria-labelledby="access-title">
          <h2 id="access-title">Accessibility</h2>
          {ACCESS_FEATURES.length > 0 && (
            <ul className="al" style={{ marginBottom: 12 }}>
              {ACCESS_FEATURES.map(([title, detail]) => <li key={title}><Icon name="check" /><span>{title}<small>{detail}</small></span></li>)}
            </ul>
          )}
          <div className="hl"><Icon name="stairs" /><div><b>Ground-floor homes</b><span>Homes marked Floor 1 on the map have no stairs to climb. Floors are indicative until confirmed.</span></div></div>
          <div className="hl"><Icon name="access" /><div><b>Tell us what you need</b><span>Accessible parking, a step-free route or a change to your home: the leasing team will go through what is possible.</span></div></div>
          <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
            <Link className="btn ol f" href="/availability?floor=1"><Icon name="list" size={18} />See Floor 1 homes</Link>
            <a className="btn ol f" href={SITE.phoneHref}><Icon name="phone" size={18} />Call {SITE.phone}</a>
          </div>
        </section>
      </div>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Neighborhood", "/neighborhood"]])} />
    </div>
  );
}
