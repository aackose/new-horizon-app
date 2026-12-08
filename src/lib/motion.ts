"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const KEY = "nh_motion_paused";
const EVENT = "nh-motion";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Lets a visitor pause decorative motion (hero drift, ticker, map traffic).
 * The choice is remembered and mirrored on <html data-motion> for CSS.
 */
export function useMotionPaused(): [boolean, (paused: boolean) => void] {
  const paused = useSyncExternalStore(subscribe, read, () => false);
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "on";
  }, [paused]);
  const set = useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      // Without storage the choice still applies through the attribute below.
    }
    document.documentElement.dataset.motion = next ? "paused" : "on";
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [paused, set];
}
