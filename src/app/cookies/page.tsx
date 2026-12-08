import Link from "next/link";
import { ConsentSettingsButton } from "@/components/ConsentBanner";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cookie Policy",
  description: "How The New Horizon website uses cookies and device storage, what loads only with your permission, and how to change your choice.",
  path: "/cookies",
});

const STORAGE: ReadonlyArray<readonly [string, string, string, string]> = [
  ["nh_consent", "Necessary", "Remembers your privacy choice.", "Until you change it"],
  ["nh_saved_plans", "Necessary", "Floor plans you bookmarked.", "Until you remove them"],
  ["nh_visit_requests", "Necessary", "Visit and waitlist requests you made, so you can see them again.", "Until you remove them"],
  ["nh_motion_paused", "Necessary", "Remembers that you paused motion.", "Until you change it"],
];

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" intro="How we use cookies and similar technologies, and the choices you have." path="/cookies">
      <h2>How we use cookies</h2>
      <p>
        Cookies and similar technologies store small pieces of information on your device. This website sets no cookies of its own.
        It uses your browser&rsquo;s local storage for the few things it needs to remember, listed below. That information stays on your
        device and is not sent to us.
      </p>
      <p>We do not use advertising cookies, and we do not use analytics cookies at this time. If that changes, we will update this page and ask for your permission first.</p>

      <h2>What is stored on your device</h2>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Storage used by this website">
        <table>
          <thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Purpose</th><th scope="col">Kept</th></tr></thead>
          <tbody>
            {STORAGE.map(([name, type, purpose, kept]) => (
              <tr key={name}><th scope="row"><code>{name}</code></th><td>{type}</td><td>{purpose}</td><td>{kept}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Content from other companies</h2>
      <p>Some content is provided by trusted third-party services, which may place their own cookies when it loads:</p>
      <ul>
        <li><b>Google Maps</b>, for the map on the neighborhood page.</li>
        <li><b>Matterport</b>, for virtual tours on floor plan pages.</li>
      </ul>
      <p>These load only after you allow &ldquo;Maps and virtual tours&rdquo;, or choose to show one of them. Links that leave this site, such as directions, the online application and the resident portal, are covered by those companies&rsquo; own policies.</p>

      <h2>Your choices</h2>
      <p>You can accept or decline optional content when you first visit, and change your mind at any time: <ConsentSettingsButton /></p>
      <p>If your browser sends a Global Privacy Control signal, we treat it as declining optional content. You can also clear this site&rsquo;s storage in your browser settings.</p>
      <p>See the <Link href="/privacy">Privacy Policy</Link> for how we handle personal information.</p>
    </LegalPage>
  );
}
