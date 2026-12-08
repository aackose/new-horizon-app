"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "nh_consent";
const EVENT = "nh-consent";
const SERVER = "server";

export interface Consent {
  /** Load maps and virtual tours from Google and Matterport, which may set their own cookies. */
  embeds: boolean;
  decidedAt: string;
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function read(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export type ConsentStatus = "unknown" | "pending" | "decided";

/**
 * The visitor's privacy choice, kept on their device.
 * "unknown" while rendering on the server, "pending" until they choose.
 */
export function useConsent(): { status: ConsentStatus; consent: Consent | null; save: (embeds: boolean) => void; reset: () => void } {
  const raw = useSyncExternalStore(subscribe, read, () => SERVER);
  const consent = useMemo<Consent | null>(() => {
    if (raw === SERVER || raw === "") return null;
    try {
      const parsed = JSON.parse(raw) as Partial<Consent>;
      return typeof parsed.embeds === "boolean" ? { embeds: parsed.embeds, decidedAt: String(parsed.decidedAt ?? "") } : null;
    } catch {
      return null;
    }
  }, [raw]);
  const save = useCallback((embeds: boolean) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ embeds, decidedAt: new Date().toISOString() }));
    } catch {
      // Without storage the choice lasts for this page only.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      // Nothing stored, nothing to clear.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const status: ConsentStatus = raw === SERVER ? "unknown" : consent ? "decided" : "pending";
  return { status, consent, save, reset };
}
