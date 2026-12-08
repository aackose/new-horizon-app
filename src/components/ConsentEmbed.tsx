"use client";

import { useState } from "react";
import { useConsent } from "@/lib/consent";
import { NewTab } from "./NewTab";

interface Props {
  src: string;
  title: string;
  provider: "Google Maps" | "Matterport";
  /** What the button offers, e.g. "the map" or "the virtual tour". */
  what: string;
  allow?: string;
  /** A link that works without loading the embed. */
  fallbackHref?: string;
}

/** Third-party content that loads only after the visitor allows it. */
export function ConsentEmbed({ src, title, provider, what, allow, fallbackHref }: Props) {
  const { consent, save } = useConsent();
  const [once, setOnce] = useState(false);

  if (consent?.embeds || once) {
    return (
      <div className="frame">
        <iframe title={title} loading="lazy" allow={allow} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" src={src} />
      </div>
    );
  }
  return (
    <div className="frame gate">
      <div>
        <p><b>Show {what}?</b></p>
        <p className="small">It comes from {provider}, which may set its own cookies.</p>
        <div className="gate-actions">
          <button type="button" className="btn" onClick={() => setOnce(true)}>Show {what}</button>
          <button type="button" className="btn ol" onClick={() => save(true)}>Always allow maps and tours</button>
        </div>
        {fallbackHref && <p className="small"><a href={fallbackHref} target="_blank" rel="noopener noreferrer">Open in {provider} instead<NewTab /></a></p>}
      </div>
    </div>
  );
}
