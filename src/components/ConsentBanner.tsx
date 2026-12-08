"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useConsent } from "@/lib/consent";

/**
 * Privacy choices. Shown until the visitor decides, and again from "Cookie settings" in the footer.
 * Accepting and declining are equally prominent, and nothing optional loads before a choice is made.
 */
export function ConsentBanner() {
  const { status, save } = useConsent();
  const [choosing, setChoosing] = useState(false);
  const [embeds, setEmbeds] = useState(false);
  const box = useRef<HTMLElement>(null);
  const pending = status === "pending";

  // Honour a browser-level "do not sell or share" signal without asking.
  useEffect(() => {
    if (pending && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) save(false);
  }, [pending, save]);

  // Reserve room so the banner never hides the element that has keyboard focus.
  useEffect(() => {
    const el = box.current;
    const root = document.documentElement;
    if (!pending || !el) {
      root.style.setProperty("--banner", "0px");
      return;
    }
    const measure = () => root.style.setProperty("--banner", `${el.offsetHeight + 12}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.setProperty("--banner", "0px");
    };
  }, [pending, choosing]);

  if (!pending) return null;

  return (
    <section ref={box} className="consent" role="region" aria-labelledby="consent-title">
      <h2 id="consent-title">Your privacy choices</h2>
      <p>
        We keep your saved plans and visit requests on your device so the site works. With your permission we also load
        maps and virtual tours from Google and Matterport, which may set their own cookies. We do not use advertising
        cookies. Read the <Link href="/privacy">Privacy Policy</Link> and <Link href="/cookies">Cookie Policy</Link>.
      </p>
      {choosing && (
        <fieldset>
          <legend className="sr-only">Choose what to allow</legend>
          <label><input type="checkbox" checked readOnly disabled /> <span><b>Necessary</b> · saved plans, visit requests and this choice. Always on.</span></label>
          <label><input type="checkbox" checked={embeds} onChange={(e) => setEmbeds(e.target.checked)} /> <span><b>Maps and virtual tours</b> · content from Google Maps and Matterport.</span></label>
        </fieldset>
      )}
      <div className="consent-actions">
        {choosing ? (
          <button type="button" className="btn" onClick={() => save(embeds)}>Save my choices</button>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => save(true)}>Accept all</button>
            <button type="button" className="btn" onClick={() => save(false)}>Necessary only</button>
            <button type="button" className="btn ol" onClick={() => setChoosing(true)}>Choose</button>
          </>
        )}
      </div>
    </section>
  );
}

/** Reopens the privacy choices. Lives in the footer on every page. */
export function ConsentSettingsButton() {
  const { reset } = useConsent();
  return <button type="button" className="linkish" onClick={reset}>Cookie settings</button>;
}
