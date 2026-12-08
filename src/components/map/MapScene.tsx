"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import type { Unit } from "@/lib/types";
import type { SceneApi, SceneState } from "./scene";

export interface MapSceneHandle {
  home: () => void;
  zoom: (factor: number) => void;
  rotate: (angle: number) => void;
}

interface Props {
  units: readonly Unit[];
  today: Date;
  state: SceneState;
  onPickUnit: (unit: number) => void;
  onPickBuilding: (building: number) => void;
  onFail: () => void;
  motionPaused: boolean;
  ref?: Ref<MapSceneHandle>;
}

/** Hosts the three.js scene. three.js is loaded on demand so other pages stay light. */
export function MapScene({ units, today, state, onPickUnit, onPickBuilding, onFail, motionPaused, ref }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<SceneApi | null>(null);
  const latest = useRef({ state, onPickUnit, onPickBuilding, onFail });
  const [readyFor, setReadyFor] = useState<string | null>(null);

  useEffect(() => {
    latest.current = { state, onPickUnit, onPickBuilding, onFail };
  });

  useImperativeHandle(ref, () => ({
    home: () => api.current?.home(),
    zoom: (factor: number) => api.current?.zoom(factor),
    rotate: (angle: number) => api.current?.rotate(angle),
  }), []);

  // Rebuild only when the availability itself changes.
  const signature = units.map((u) => `${u.number}${u.status[0]}${u.expected ?? ""}`).join("|");
  const ready = readyFor === signature;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    import("./scene")
      .then(({ createScene }) => {
        if (cancelled) return;
        api.current = createScene(el, {
          units,
          today,
          fontFamily: getComputedStyle(document.body).fontFamily,
          onPickUnit: (n) => latest.current.onPickUnit(n),
          onPickBuilding: (b) => latest.current.onPickBuilding(b),
        });
        api.current.update(latest.current.state);
        setReadyFor(signature);
      })
      .catch((error: unknown) => {
        console.error("[map] 3D model failed to start:", error);
        if (!cancelled) latest.current.onFail();
      });
    return () => {
      cancelled = true;
      api.current?.dispose();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- units and today are captured through `signature`
  }, [signature]);

  useEffect(() => {
    api.current?.update(state);
  }, [state, ready]);

  useEffect(() => {
    api.current?.setMotion(!motionPaused);
  }, [motionPaused, ready]);

  return (
    <>
      <div ref={host} className="scene" />
      {!ready && <p className="mload">Loading the 3D model…</p>}
    </>
  );
}
