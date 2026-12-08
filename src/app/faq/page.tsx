import Link from "next/link";
import { FaqExplorer } from "@/components/FaqExplorer";
import { JsonLd } from "@/components/JsonLd";
import { FAQ, FAQ_GROUPS } from "@/data/content";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { Icon } from "@/components/Icon";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about pets, monthly costs, applying, parking, laundry, accessibility, schools and office hours at The New Horizon apartments in San Antonio, TX.",
  path: "/faq",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
};

export default function FaqPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Frequently asked questions</h1>
        <p>{FAQ.length} answers about living at {SITE.name}. Not here? Call the leasing office at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </header>
      <div className="section" style={{ maxWidth: 820, paddingTop: 18 }}>
        <FaqExplorer groups={FAQ_GROUPS} />
        <div className="band" style={{ marginTop: 24 }}>
          <h2>Still have a question?</h2>
          <p>The leasing team is in {SITE.hours}.</p>
          <div className="cta">
            <a className="btn go" href={SITE.phoneHref}><Icon name="phone" size={18} />Call {SITE.phone}</a>
            <Link className="btn glass" href="/visit"><Icon name="cal" size={18} />Book a Visit</Link>
            <Link className="btn glass" href="/help"><Icon name="help" size={18} />More help</Link>
          </div>
        </div>
      </div>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbs([["Home", "/"], ["FAQ", "/faq"]])} />
    </div>
  );
}
