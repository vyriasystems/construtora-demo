"use client";

type PlanId = "3-suites" | "4-suites" | "cobertura";

const rooms: Record<PlanId, { label: string; x: number; y: number }[]> = {
  "3-suites": [
    { label: "Living", x: 28, y: 42 },
    { label: "Varanda", x: 28, y: 78 },
    { label: "Cozinha", x: 62, y: 28 },
    { label: "Suíte 1", x: 78, y: 62 },
    { label: "Suíte 2", x: 78, y: 82 },
    { label: "Master", x: 58, y: 82 },
  ],
  "4-suites": [
    { label: "Living", x: 26, y: 38 },
    { label: "Gourmet", x: 26, y: 72 },
    { label: "Copa", x: 52, y: 22 },
    { label: "Office", x: 74, y: 22 },
    { label: "Master", x: 78, y: 52 },
    { label: "Suítes", x: 78, y: 80 },
  ],
  cobertura: [
    { label: "Social", x: 24, y: 36 },
    { label: "Íntimo", x: 72, y: 30 },
    { label: "Rooftop", x: 50, y: 18 },
    { label: "Piscina", x: 24, y: 78 },
    { label: "Master", x: 76, y: 78 },
  ],
};

export function FloorPlan({ plan }: { plan: PlanId }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={`Planta ${plan}`}>
      <rect width="100" height="100" fill="#F4F0E8" />
      <g fill="none" stroke="#0B0B0C" strokeWidth="0.7">
        <rect x="6" y="6" width="88" height="88" />
        {plan === "3-suites" && (
          <>
            <rect x="6" y="6" width="46" height="52" />
            <rect x="52" y="6" width="42" height="34" />
            <rect x="6" y="58" width="46" height="36" />
            <rect x="52" y="40" width="42" height="24" />
            <rect x="52" y="64" width="21" height="30" />
            <rect x="73" y="64" width="21" height="30" />
            <path d="M18 58 v-8 h10" />
            <path d="M52 22 h-8" />
          </>
        )}
        {plan === "4-suites" && (
          <>
            <rect x="6" y="6" width="42" height="48" />
            <rect x="48" y="6" width="22" height="22" />
            <rect x="70" y="6" width="24" height="22" />
            <rect x="6" y="54" width="42" height="40" />
            <rect x="48" y="28" width="46" height="34" />
            <rect x="48" y="62" width="23" height="32" />
            <rect x="71" y="62" width="23" height="32" />
            <path d="M27 54 v-10 h8" />
            <path d="M70 17 h-8" />
          </>
        )}
        {plan === "cobertura" && (
          <>
            <rect x="6" y="6" width="88" height="16" />
            <rect x="6" y="22" width="44" height="42" />
            <rect x="50" y="22" width="44" height="42" />
            <rect x="6" y="64" width="44" height="30" />
            <rect x="50" y="64" width="44" height="30" />
            <circle cx="24" cy="78" r="8" />
            <path d="M50 22 v42" />
            <path d="M28 22 v-8" />
          </>
        )}
      </g>
      <g fill="#8F7344" fontFamily="Inter, sans-serif" fontSize="3.2" letterSpacing="0.08" textAnchor="middle">
        {rooms[plan].map((room) => (
          <text key={room.label} x={room.x} y={room.y}>
            {room.label.toUpperCase()}
          </text>
        ))}
      </g>
      <rect x="6" y="6" width="88" height="88" fill="none" stroke="#C4A46A" strokeWidth="0.35" />
    </svg>
  );
}
