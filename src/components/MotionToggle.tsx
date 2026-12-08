"use client";

import { useMotionPaused } from "@/lib/motion";
import { Icon } from "./Icon";

/** Pause or resume decorative motion. Required wherever something moves on its own for more than five seconds. */
export function MotionToggle({ className = "motion-toggle" }: { className?: string }) {
  const [paused, setPaused] = useMotionPaused();
  return (
    <button type="button" className={className} aria-pressed={paused} onClick={() => setPaused(!paused)}>
      <Icon name={paused ? "motion" : "pause"} size={16} />
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
