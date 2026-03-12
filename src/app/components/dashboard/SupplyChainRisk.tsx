import { useEffect, useState } from "react";

const corridors = [
  {
    name: "Red Sea / Suez",
    shortName: "Red Sea",
    risk: 92,
    color: "#EF4444",
    status: "CRITICAL",
    volume: "$1.2T/yr",
    detail: "Active conflict zone",
    flag: "🔴",
  },
  {
    name: "Strait of Hormuz",
    shortName: "Hormuz",
    risk: 74,
    color: "#F59E0B",
    status: "HIGH",
    volume: "$830B/yr",
    detail: "Iran tensions",
    flag: "🟡",
  },
  {
    name: "South China Sea",
    shortName: "S. China Sea",
    risk: 58,
    color: "#F59E0B",
    status: "ELEVATED",
    volume: "$3.4T/yr",
    detail: "Territorial dispute",
    flag: "🟡",
  },
  {
    name: "Malacca Strait",
    shortName: "Malacca",
    risk: 34,
    color: "#22C55E",
    status: "NORMAL",
    volume: "$800B/yr",
    detail: "Operational",
    flag: "🟢",
  },
];

const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function CircularGauge({ risk, color, size = 100 }: { risk: number; color: string; size?: number }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(risk), 300);
    return () => clearTimeout(timer);
  }, [risk]);

  const offset = CIRCUMFERENCE * (1 - animated / 100);
  const cx = size / 2;
  const cy = size / 2;
  const r = (size / 2) * 0.68;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - animated / 100);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
      {/* Track */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="rgba(30,58,138,0.3)"
        strokeWidth="6"
      />
      {/* Progress */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        style={{
          transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
          filter: `drop-shadow(0 0 4px ${color}60)`,
        }}
      />
      {/* Inner track glow */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.15"
        strokeDasharray={circ}
        strokeDashoffset={0}
      />
    </svg>
  );
}

export function SupplyChainRisk() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {corridors.map((corridor) => (
        <div
          key={corridor.name}
          className="rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-200"
          style={{
            background: `linear-gradient(135deg, ${corridor.color}08, rgba(15,23,42,0.7))`,
            border: `1px solid ${corridor.color}25`,
          }}
        >
          <div className="relative flex items-center justify-center" style={{ width: 88, height: 88 }}>
            <CircularGauge risk={corridor.risk} color={corridor.color} size={88} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontSize: 18,
                  color: corridor.color,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {corridor.risk}%
              </span>
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 8, color: "#64748B", marginTop: 1 }}>RISK</span>
            </div>
          </div>
          <div className="text-center">
            <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#E2E8F0", fontWeight: 600, lineHeight: 1.3 }}>
              {corridor.shortName}
            </div>
            <div
              className="mt-1 px-2 py-0.5 rounded inline-block"
              style={{
                background: `${corridor.color}18`,
                color: corridor.color,
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 9,
                fontWeight: 700,
              }}
            >
              {corridor.status}
            </div>
          </div>
          <div className="w-full pt-2" style={{ borderTop: `1px solid ${corridor.color}15` }}>
            <div className="flex justify-between">
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#475569" }}>Volume</span>
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 9, color: "#64748B" }}>{corridor.volume}</span>
            </div>
            <div className="flex justify-between mt-0.5">
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#475569" }}>Status</span>
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: corridor.color }}>{corridor.detail}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
