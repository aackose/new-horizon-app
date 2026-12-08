import type { Plan, RoomKind } from "@/lib/types";

const FILL: Record<RoomKind, string> = {
  living: "#F3E3C9",
  kitchen: "#F6D3BC",
  bed: "#CFE0F6",
  bath: "#CDEBDD",
  closet: "#E4E9F0",
};

/** Illustrative floor plan drawn from the plan's room list. */
export function PlanDiagram({ plan, labels = true }: { plan: Plan; labels?: boolean }) {
  const width = Math.max(...plan.rooms.map((r) => r.x + r.w));
  const height = Math.max(...plan.rooms.map((r) => r.y + r.h));
  return (
    <svg
      viewBox={`-1 -1 ${width + 2} ${height + 2}`}
      role="img"
      aria-label={`Illustrative floor plan of ${plan.name}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {plan.rooms.map((r) => (
        <g key={r.label}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={0.5} fill={FILL[r.kind]} stroke="#14213D" strokeWidth={0.35} />
          {labels && (
            <>
              <text x={r.x + r.w / 2} y={r.y + r.h / 2} fontSize={1.25} fontWeight={700} textAnchor="middle" fill="#14213D">
                {r.label}
              </text>
              <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 1.7} fontSize={1} textAnchor="middle" fill="#51607A">
                {r.w} × {r.h} ft
              </text>
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
