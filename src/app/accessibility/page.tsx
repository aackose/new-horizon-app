import Link from "next/link";
import { ContactBlock, LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web Accessibility",
  description: "The New Horizon's commitment to digital accessibility. This website strives to conform with WCAG 2.2 Level AA. Tell us if something does not work for you.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPage title="Web Accessibility" intro="We are committed to digital accessibility for people with disabilities." path="/accessibility">
      <p>We keep improving the experience for everyone and apply the relevant accessibility standards so that all visitors have equal access to this website.</p>

      <h2>Our standards</h2>
      <p>
        The World Wide Web Consortium (W3C) publishes the Web Content Accessibility Guidelines (WCAG) to help designers and developers make
        websites usable by people with disabilities. This website strives to conform with WCAG 2.2 Level AA.
      </p>

      <h2>What we have done</h2>
      <ul>
        <li>Every page works with a keyboard, has a skip link, and shows a clear focus outline.</li>
        <li>Text and controls are designed to meet AA contrast, and buttons are large enough to tap comfortably.</li>
        <li>Images have text alternatives, and pages use headings, landmarks and labelled form fields.</li>
        <li>Moving content can be paused, and the site respects your device&rsquo;s reduced-motion setting.</li>
        <li>Nothing needs a dragging gesture: the 3D map has turn and zoom buttons.</li>
        <li>Form errors are announced and tied to the field that needs attention.</li>
      </ul>

      <h2>Known limits</h2>
      <ul>
        <li>The 3D community map is a visual model. Everything it shows is also in the <Link href="/availability">availability list</Link> and the list view on the map page.</li>
        <li>Maps and virtual tours come from Google and Matterport. We cannot control the accessibility of their content, so each has a plain link or a text alternative beside it.</li>
        <li>The resident portal and the online application are run by other companies and open in a new tab.</li>
      </ul>

      <h2>Feedback</h2>
      <p>We welcome feedback on the accessibility of this website. If something does not work for you, or you need information in another format, contact us:</p>
      <ContactBlock />
      <p>We will make every effort to respond within 24 to 48 business hours.</p>
    </LegalPage>
  );
}
