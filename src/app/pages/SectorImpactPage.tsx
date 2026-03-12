import { SectorImpact } from "../components/dashboard/SectorImpact";
import { BarChart3 } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";

const radarData = [
  { subject: "Petroleum", risk: 87 },
  { subject: "Electronics", risk: 72 },
  { subject: "Fertilizers", risk: 68 },
  { subject: "Coal", risk: 61 },
  { subject: "Pharma", risk: 38 },
  { subject: "Engineering", risk: 29 },
];

export function SectorImpactPage() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
          <BarChart3 size={18} color="#F59E0B" />
        </div>
        <div>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
            India Sector Impact Analysis
          </h1>
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            Geopolitical risk exposure across India's key import and export sectors
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
            Sector Risk Bars
          </h2>
          <SectorImpact />
        </div>

        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 8, marginTop: 0 }}>
            Risk Radar Overview
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <PolarGrid stroke="rgba(59,130,246,0.15)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#64748B", fontSize: 11, fontFamily: "Roboto" }}
              />
              <Radar
                name="Risk"
                dataKey="risk"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { label: "Highest Risk", value: "Petroleum", color: "#EF4444" },
              { label: "Most Improved", value: "Engineering", color: "#22C55E" },
              { label: "Avg Risk Score", value: "59.2%", color: "#F59E0B" },
              { label: "Monitored", value: "6 Sectors", color: "#3B82F6" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-lg"
                style={{ background: "rgba(30,58,138,0.1)", border: "1px solid rgba(59,130,246,0.1)" }}
              >
                <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>{item.label}</div>
                <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 14, color: item.color, fontWeight: 700, marginTop: 2 }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
