import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Disclaimer",
  description: "Disclaimer for The New Horizon website: availability, prices, special offers, specifications and square footage are subject to change.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" intro="Please read this alongside the information on this website." path="/disclaimer">
      <p>The New Horizon and its management company are not responsible for typographical errors.</p>
      <p>Availability of apartments, prices, special offers and specifications are subject to change without notice.</p>
      <p>Square footage listed for the floor plans is approximate and may vary depending on where each floor plan is located.</p>
      <h2>On this website</h2>
      <ul>
        <li>Availability, floor numbers and expected move-in dates are indicative. The leasing office confirms them.</li>
        <li>Floor plan drawings and the 3D community map are illustrative and not to scale.</li>
        <li>Monthly cost estimates use flat charges from current leases. Your lease states what you pay.</li>
      </ul>
      <h2>Your information</h2>
      <p>We respect the privacy of our website visitors. We do not share your information with third-party advertisers or data aggregators. The Privacy Policy explains what we collect and why.</p>
    </LegalPage>
  );
}
