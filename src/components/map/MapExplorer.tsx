"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { FilterBar } from "@/components/FilterBar";
import { Icon } from "@/components/Icon";
import { planByLetter } from "@/data/plans";
import { EXTRA_MONTHLY } from "@/data/site";
import { type Filters, filtersFromParams, filtersToQuery, matchesFilters, shownUnits } from "@/lib/filters";
import { money, planSpec } from "@/lib/format";
import type { Availability, Unit } from "@/lib/types";
import { useMotionPaused } from "@/lib/motion";
import { useAvailability } from "@/lib/useAvailability";
import { isOpen, whenText, windowOf, WINDOW_LABEL } from "@/lib/units";
import { MapScene, type MapSceneHandle } from "./MapScene";
import type { SceneState } from "./scene";

const bedsOf = (u: Unit) => planByLetter(u.plan).beds;

export function MapExplorer({ initial, now }: { initial: Availability; now: string }) {
  const { units, today } = useAvailability(initial, now);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const scene = useRef<MapSceneHandle>(null);

  const [filters, setFilters] = useState<Filters>(() => filtersFromParams(new URLSearchParams(params.toString())));
  const [unit, setUnit] = useState<number | null>(() => {
    const n = Number(params.get("unit"));
    return Number.isInteger(n) && n >= 1 && n <= 204 ? n : null;
  });
  const [building, setBuilding] = useState<number | null>(null);
  const [view, setView] = useState<"3d" | "list">("3d");
  const [failed, setFailed] = useState(false);
  const [motionPaused, setMotionPaused] = useMotionPaused();

  const byNumber = useMemo(() => new Map(units.map((u) => [u.number, u])), [units]);
  const selected = unit ? byNumber.get(unit) : undefined;
  const activeBuilding = selected ? selected.building : building;

  const sync = useCallback(
    (nextFilters: Filters, nextUnit: number | null) => router.replace(`${pathname}${filtersToQuery(nextFilters, { unit: nextUnit })}`, { scroll: false }),
    [router, pathname],
  );
  const changeFilters = (next: Filters) => { setFilters(next); sync(next, unit); };
  const pickUnit = useCallback((n: number) => { setUnit(n); setBuilding(null); sync(filters, n); }, [filters, sync]);
  const pickBuilding = useCallback((b: number) => { setUnit(null); setBuilding(b); sync(filters, null); }, [filters, sync]);
  const clear = () => { setUnit(null); setBuilding(null); sync(filters, null); };
  const onFail = useCallback(() => { setFailed(true); setView("list"); }, []);

  const shown = useMemo(() => shownUnits(units, filters, bedsOf, today), [units, filters, today]);
  const sceneState = useMemo<SceneState>(() => {
    const current = unit ? byNumber.get(unit) : undefined;
    return {
      visible: new Set(units.filter((u) => matchesFilters(u, filters, bedsOf, today)).map((u) => u.number)),
      building: current ? current.building : building,
      unit,
    };
  }, [units, filters, today, unit, building, byNumber]);

  const inBuilding = activeBuilding ? units.filter((u) => u.building === activeBuilding) : [];
  const openInBuilding = inBuilding.filter(isOpen);

  return (
    <div className="map-shell">
      <div style={{ display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <div className="seg" role="group" aria-label="View">
          <button type="button" aria-pressed={view === "3d"} onClick={() => setView("3d")} disabled={failed}><Icon name="cube" size={16} />3D</button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}><Icon name="list" size={16} />List</button>
        </div>
        <p className="mut small" aria-live="polite">{shown.length} open {shown.length === 1 ? "home" : "homes"} shown</p>
      </div>
      <FilterBar filters={filters} units={units} today={today} onChange={changeFilters} />

      <div className="stage" style={view === "list" ? { height: "auto", minHeight: 0, background: "transparent", boxShadow: "none" } : undefined}>
        {view === "3d" && !failed && (
          <>
            <MapScene ref={scene} units={units} today={today} state={sceneState} onPickUnit={pickUnit} onPickBuilding={pickBuilding} onFail={onFail} motionPaused={motionPaused} />
            <p className="mnote">Schematic model. Drag or use the arrow buttons to turn, pinch or scroll to zoom, tap a building. Every open home is also listed below the map and in the List view.</p>
            <div className="zc">
              <button type="button" aria-label="Zoom in" onClick={() => scene.current?.zoom(0.7)}><Icon name="plus" /></button>
              <button type="button" aria-label="Zoom out" onClick={() => scene.current?.zoom(1.35)}><Icon name="minus" /></button>
              <button type="button" aria-label="Turn left" onClick={() => scene.current?.rotate(-Math.PI / 8)}><Icon name="rotl" /></button>
              <button type="button" aria-label="Turn right" onClick={() => scene.current?.rotate(Math.PI / 8)}><Icon name="rotr" /></button>
              <button type="button" aria-label="Reset view" onClick={() => scene.current?.home()}><Icon name="home" /></button>
              <button type="button" aria-label={motionPaused ? "Play motion" : "Pause motion"} aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}><Icon name={motionPaused ? "motion" : "pause"} /></button>
            </div>
          </>
        )}
        {view === "list" && (
          <div className="stack" style={{ gap: 8 }}>
            {failed && <p className="notice">The 3D model could not start on this device. The list shows the same homes.</p>}
            {shown.length ? shown.map((u) => {
              const plan = planByLetter(u.plan);
              const w = windowOf(u, today);
              return (
                <button key={u.number} type="button" className="urow" onClick={() => pickUnit(u.number)} aria-pressed={unit === u.number}>
                  <span className={`un${u.status === "soon" ? " soon" : ""}`}>{u.number}</span>
                  <span><b>{plan.name}</b> · Building {u.building} · Floor {u.floor}<small>{plan.beds} bed · {w ? WINDOW_LABEL[w] : ""}</small></span>
                  <span className="pr">{money(plan.rent)}<small>/mo</small></span>
                </button>
              );
            }) : <p className="card mut">No open homes match these filters.</p>}
          </div>
        )}

        {(selected || activeBuilding) && (
          <aside className="mcard" aria-live="polite" style={view === "list" ? { position: "sticky", marginTop: 10 } : undefined}>
            {selected ? (
              <>
                <div className="hd">
                  <span className={`un${selected.status === "soon" ? " soon" : selected.status === "unavailable" ? " off" : ""}`}>{selected.number}</span>
                  <span><b>Unit {selected.number} · {planByLetter(selected.plan).name}</b><br /><span className="mut small">Building {selected.building} · Floor {selected.floor} · {planSpec(planByLetter(selected.plan))}</span></span>
                  <button type="button" className="x" aria-label="Close" onClick={clear}><Icon name="close" size={16} /></button>
                </div>
                <p className="small">{whenText(selected, today)}</p>
                <p><b>{money(planByLetter(selected.plan).rent)} /mo rent · about {money(planByLetter(selected.plan).rent + EXTRA_MONTHLY)} all in</b></p>
                <div className="acts">
                  <Link className="btn ol f" href={`/floor-plans/${planByLetter(selected.plan).slug}`}><Icon name="area" size={18} />Plan details</Link>
                  {isOpen(selected) && <Link className="btn go f" href={`/visit?plan=${planByLetter(selected.plan).slug}&unit=${selected.number}`}><Icon name="cal" size={18} />Book a Visit</Link>}
                </div>
              </>
            ) : (
              <>
                <div className="hd">
                  <span className="un dark">{activeBuilding}</span>
                  <span><b>Building {activeBuilding} · {inBuilding[0] ? planByLetter(inBuilding[0].plan).name : ""}</b><br /><span className="mut small">{inBuilding.length} homes · {openInBuilding.filter((u) => u.status === "available").length} ready now · {openInBuilding.filter((u) => u.status === "soon").length} opening soon</span></span>
                  <button type="button" className="x" aria-label="Close" onClick={clear}><Icon name="close" size={16} /></button>
                </div>
                {openInBuilding.length ? (
                  <div className="opts">
                    {openInBuilding.map((u) => (
                      <button key={u.number} type="button" className="chip" onClick={() => pickUnit(u.number)}>
                        <span className={`dot${u.status === "soon" ? " soon" : ""}`} />Unit {u.number} <em>Floor {u.floor}</em>
                      </button>
                    ))}
                  </div>
                ) : <p className="mut small">Every home here is occupied or being prepared.</p>}
              </>
            )}
          </aside>
        )}
      </div>

      {view === "3d" && (
        <div className="filters" role="group" aria-label="Open homes">
          {shown.map((u) => (
            <button key={u.number} type="button" className="chip" aria-pressed={unit === u.number} onClick={() => pickUnit(u.number)}>
              <span className={`dot${u.status === "soon" ? " soon" : ""}`} />{u.number} <em>{planByLetter(u.plan).name.replace("The ", "")} · {u.status === "available" ? "now" : "soon"}</em>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
