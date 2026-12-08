import { SavedPlans } from "@/components/SavedPlans";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Saved Plans",
  description: "Floor plans you have saved on this device.",
  path: "/saved",
  index: false,
});

export default function SavedPage() {
  return (
    <div className="wrap">
      <header className="page-head"><h1>Saved plans</h1></header>
      <section className="section" style={{ paddingTop: 18, maxWidth: 640 }} aria-label="Saved floor plans">
        <SavedPlans />
      </section>
    </div>
  );
}
