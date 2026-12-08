import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FAQ } from "@/data/content";
import { SITE } from "@/data/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about pets, monthly costs, applying, parking, laundry, accessibility and office hours at The New Horizon apartments in San Antonio, TX.",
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
        <p>Not here? Call the leasing office at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </header>
      <section className="section stack" style={{ maxWidth: 780, gap: 10 }} aria-label="Questions and answers">
        {FAQ.map(([question, answer], i) => (
          <details key={question} className="faq" open={i === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <p style={{ marginTop: 14 }}><Link className="btn go" href="/visit">Book a visit</Link></p>
      </section>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbs([["Home", "/"], ["FAQ", "/faq"]])} />
    </div>
  );
}
