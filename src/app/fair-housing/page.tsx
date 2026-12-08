import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Equal Housing Opportunity",
  description: "The New Horizon's Equal Housing Opportunity policy under the Federal Fair Housing Act.",
  path: "/fair-housing",
});

export default function FairHousingPage() {
  return (
    <LegalPage title="Equal Housing Opportunity" intro="Every home at The New Horizon is offered on an equal opportunity basis." path="/fair-housing">
      <p>
        Everything advertised on this website is subject to the Federal Fair Housing Act. The Act makes it illegal to advertise any preference,
        limitation or discrimination because of race, color, religion, sex, disability, familial status or national origin, or an intention to
        make any such preference, limitation or discrimination.
      </p>
      <p>We will not knowingly accept any advertising for real estate that violates the law.</p>
      <p>All persons are hereby informed that all dwellings advertised here are available on an equal opportunity basis.</p>
    </LegalPage>
  );
}
