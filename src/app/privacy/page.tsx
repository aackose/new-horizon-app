import Link from "next/link";
import { ConsentSettingsButton } from "@/components/ConsentBanner";
import { ContactBlock, LegalPage } from "@/components/LegalPage";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How The New Horizon collects, uses and protects personal information on this website, and the rights you have under GDPR and US state privacy laws.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="What we collect on this website, why, and the rights you have." path="/privacy">
      <h2>Who we are</h2>
      <p>This website is operated for {SITE.legalName}, {SITE.address}, professionally managed by {SITE.manager}. For privacy questions, use the contact details at the end of this page.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Visit and waitlist requests.</b> Your name, phone number, the floor plan or home you chose, your preferred day and time, and any accessibility needs you choose to tell us. Accessibility needs are optional.</li>
        <li><b>Technical information.</b> Our hosting provider records standard server logs, such as IP address, browser type and the pages requested, to deliver the site and keep it secure.</li>
        <li><b>Information kept on your device.</b> Saved plans, your requests and your privacy choice are stored in your browser and are not sent to us. See the <Link href="/cookies">Cookie Policy</Link>.</li>
      </ul>
      <p>We do not ask for payment details, government ID numbers or account passwords on this website. Applications and rent payments are handled by separate services with their own privacy policies.</p>

      <h2>How we use it, and our legal bases</h2>
      <ul>
        <li>To arrange the visit or waitlist place you asked for (steps taken at your request before entering into a lease).</li>
        <li>To plan for accessibility needs you told us about (your consent, which you can withdraw).</li>
        <li>To run, secure and improve the website (our legitimate interests).</li>
        <li>To meet our legal obligations.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We do not sell personal information, and we do not share it with third-party advertisers or data aggregators. We share it only with:</p>
      <ul>
        <li>The leasing team and the management company, to respond to your request.</li>
        <li>Service providers that host this website and deliver requests to the leasing office, only so they can provide that service.</li>
        <li>Authorities, when the law requires it.</li>
      </ul>
      <p>Maps and virtual tours come from Google and Matterport and load only with your permission. When they load, those companies receive technical information such as your IP address.</p>

      <h2>How long we keep it</h2>
      <p>We keep request details only as long as needed to respond to you and to meet legal and record-keeping requirements, then delete or anonymize them. Information stored on your device stays until you remove it.</p>

      <h2>International visitors</h2>
      <p>This website is hosted in the United States and is intended for people looking for a home in San Antonio, Texas. If you visit from another country, your information is processed in the United States.</p>

      <h2>Your rights</h2>
      <p>Depending on where you live, including under the EU and UK General Data Protection Regulation (GDPR) and US state privacy laws such as those of Texas and California, you may have the right to:</p>
      <ul>
        <li>Know what personal information we hold about you and get a copy of it.</li>
        <li>Have it corrected or deleted.</li>
        <li>Restrict or object to how we use it.</li>
        <li>Receive it in a portable format.</li>
        <li>Withdraw consent at any time, without affecting what was done before.</li>
        <li>Opt out of the sale or sharing of personal information. We do neither.</li>
        <li>Complain to your data protection authority or state attorney general.</li>
      </ul>
      <p>To use any of these rights, contact us using the details below. We will not treat you differently for doing so, and we may need to confirm your identity first.</p>

      <h2>Your privacy choices</h2>
      <p>Change what optional content loads at any time: <ConsentSettingsButton /> We honour Global Privacy Control signals from your browser.</p>

      <h2>Children</h2>
      <p>This website is for adults looking for housing. We do not knowingly collect personal information from children under 13.</p>

      <h2>Security</h2>
      <p>The site is served over an encrypted connection, and request details are validated and sent only to the leasing office&rsquo;s systems. No method of transmission is completely secure, so please do not send sensitive information through the forms.</p>

      <h2>Changes</h2>
      <p>We will post any changes here and update the date at the top of this page.</p>

      <h2>Contact us</h2>
      <ContactBlock />
    </LegalPage>
  );
}
