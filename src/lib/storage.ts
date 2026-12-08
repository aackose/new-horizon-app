"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const EVENT = "nh-store";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function read(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

/**
 * A list kept in localStorage and shared across components and tabs.
 * Renders an empty list on the server, then the stored one after hydration.
 */
export function useStoredList<T>(key: string): [T[], (next: T[]) => void] {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  const value = useMemo<T[]>(() => {
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }, [raw]);
  const set = useCallback(
    (next: T[]) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private mode, quota). The list then lasts for this visit only.
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );
  return [value, set];
}

export const SAVED_KEY = "nh_saved_plans";
export const VISITS_KEY = "nh_visit_requests";
