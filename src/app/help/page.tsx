import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { NewTab } from "@/components/NewTab";

export const metadata = pageMeta({
  title: "Help and Contact",
  description: "Contact The New Horizon leasing office in San Antonio, TX, get the e-brochure, refer a friend, read the pet policy, apply online or reach the resident portal.",
  path: "/help",
});

const TOPICS: ReadonlyArray<readonly [string, IconName, string, string]> = [
  ["/visit", "cal", "Request an appointment", "Pick a day and time for an in-person or virtual visit."],
  ["/brochure", "book", "E-brochure", "Choose floor plans, then print, save as a PDF, or send by email or text."],
  ["/refer", "share", "Refer a friend", "Send this website to someone who is looking for a home."],
  ["/pets", "paw", "Pet policy", "What is allowed, how many pets, and breed rules."],
  ["/faq", "help", "Frequently asked questions", "Bills, applying, parking, laundry, schools and more."],
  ["/gallery", "area", "Photo gallery", "The grounds, the pools and inside the homes."],
  ["/neighborhood", "pin", "Points of interest", "What is nearby, getting around and directions."],
  ["/availability", "list", "Available homes", "Everything open now or opening soon."],
  ["/saved", "mark", "Saved plans", "Floor plans you bookmarked on this device."],
  ["/accessibility", "access", "Web accessibility", "Our accessibility commitment and how to send feedback."],
  ["/privacy", "shield", "Privacy and cookies", "What we collect, your rights and your choices."],
];

export default function HelpPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Help and contact</h1>
        <p>We would love to hear from you. Give us a call, or find what you need below.</p>
      </header>

      <div className="section cols2" style={{ paddingTop: 18, alignItems: "start" }}>
        <section className="card" aria-labelledby="call-title">
          <h2 id="call-title">Give us a call</h2>
          <div className="hl"><Icon name="phone" /><div><b><a href={SITE.phoneHref}>{SITE.phone}</a></b><span>TTY: {SITE.tty}</span></div></div>
          <div className="hl"><Icon name="cal" /><div><b>Office hours</b><span>Monday to Friday, 8 AM to 6 PM<br />Saturday, 10 AM to 4 PM<br />Closed Sunday</span></div></div>
          <div className="hl"><Icon name="pin" /><div><b>Address</b><span>{SITE.address}</span></div></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a className="btn go f" href={SITE.phoneHref}><Icon name="phone" size={18} />Call now</a>
            <a className="btn ol f" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18} />Directions<NewTab /></a>
          </div>
        </section>

        <section className="card" aria-labelledby="residents-title">
          <h2 id="residents-title">Applicants and residents</h2>
          <ul className="pl">
            <li><a href={SITE.applyUrl} target="_blank" rel="noopener noreferrer"><Icon name="doc" /><span>Apply online<small>Each adult 18+ completes an application.</small><span className="sr-only"> (opens in a new tab)</span></span><Icon name="external" size={18} className="g" /></a></li>
            <li><a href={SITE.residentPortalUrl} target="_blank" rel="noopener noreferrer"><Icon name="key" /><span>Resident portal<small>Pay rent and request maintenance.</small><span className="sr-only"> (opens in a new tab)</span></span><Icon name="external" size={18} className="g" /></a></li>
            <li><Link href="/login/management"><Icon name="building" /><span>Property management<small>Staff sign-in.</small></span><Icon name="chev" className="g" /></Link></li>
          </ul>
          <p className="notice" style={{ marginTop: 12 }}><b>Specials:</b> none are listed right now. Call the office to ask what is coming up.</p>
        </section>
      </div>

      <section className="section" aria-labelledby="topics-title">
        <div className="head"><h2 id="topics-title">Find what you need</h2></div>
        <ul className="grid">
          {TOPICS.map(([href, icon, title, text]) => (
            <li key={href}>
              <Link className="help-card" href={href}>
                <span className="ic"><Icon name={icon} /></span>
                <span><b>{title}</b><small>{text}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Help", "/help"]])} />
    </div>
  );
}
