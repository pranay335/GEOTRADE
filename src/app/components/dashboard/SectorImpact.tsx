import { useEffect, useState } from "react";

const sectors = [
  { name: "Petroleum & Energy", risk: 87, change: "+12%", color: "#EF4444", icon: "⛽", imports: "$142B", trend: "up" },
  { name: "Electronics & Semiconductors", risk: 72, change: "+8%", color: "#F59E0B", icon: "💻", imports: "$78B", trend: "up" },
  { name: "Fertilizers & Agri-Chem", risk: 68, change: "+15%", color: "#F59E0B", icon: "🌾", imports: "$21B", trend: "up" },
  { name: "Coal & Thermal Energy", risk: 61, change: "+4%", color: "#F59E0B", icon: "⚡", imports: "$54B", trend: "up" },
  { name: "Pharmaceuticals", risk: 38, change: "-3%", color: "#22C55E", icon: "💊", imports: "$11B", trend: "down" },
  { name: "Engineering Exports", risk: 29, change: "-7%", color: "#22C55E", icon: "⚙️", exports: "$110B", trend: "down" },
];

function RiskBar({ risk, color, delay }: { risk: number; color: string; delay: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(risk), delay);
    return () => clearTimeout(timer);
  }, [risk, delay]);

  return (
    <div className="relative" style={{ height: 6, background: "rgba(30,58,138,0.25)", borderRadius: 3, overflow: "hidden" }}>
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}80, ${color})`,
          borderRadius: 3,
          transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: `0 0 8px ${color}50`,
        }}
      />
    </div>
  );
}

export function SectorImpact() {
  return (
    <div className="flex flex-col gap-3">
      {sectors.map((sector, index) => (
        <div
          key={sector.name}
          className="rounded-xl px-4 py-3 transition-all duration-200 hover:scale-[1.01]"
          style={{
            background: "rgba(15,23,42,0.6)",
            border: "1px solid rgba(59,130,246,0.12)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `${sector.color}40`;
            (e.currentTarget as HTMLDivElement).style.background = `${sector.color}08`;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(59,130,246,0.12)";
            (e.currentTarget as HTMLDivElement).style.background = "rgba(15,23,42,0.6)";
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 14 }}>{sector.icon}</span>
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#CBD5E1" }}>{sector.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontSize: 11,
                  color: sector.trend === "up" ? "#EF4444" : "#22C55E",
                  fontWeight: 600,
                }}
              >
                {sector.change}
              </span>
              <span
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontSize: 14,
                  color: sector.color,
                  fontWeight: 700,
                }}
              >
                {sector.risk}%
              </span>
            </div>
          </div>
          <RiskBar risk={sector.risk} color={sector.color} delay={index * 120} />
          <div className="flex items-center justify-between mt-1.5">
            <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>
              {sector.imports ? `Imports: ${sector.imports}/yr` : `Exports: ${sector.exports}/yr`}
            </span>
            <span
              className="px-1.5 py-0.5 rounded text-xs"
              style={{
                background: sector.risk >= 70 ? "rgba(239,68,68,0.1)" : sector.risk >= 50 ? "rgba(245,158,11,0.1)" : "rgba(34,197,94,0.1)",
                color: sector.risk >= 70 ? "#EF4444" : sector.risk >= 50 ? "#F59E0B" : "#22C55E",
                fontFamily: "Roboto, sans-serif",
                fontSize: 9,
              }}
            >
              {sector.risk >= 70 ? "HIGH RISK" : sector.risk >= 50 ? "ELEVATED" : "MANAGED"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
