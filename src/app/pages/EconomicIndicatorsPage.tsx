import { EconomicIndicators } from "../components/dashboard/EconomicIndicators";
import { TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const gdpImpactData = [
  { sector: "Petroleum", impact: -1.8, color: "#EF4444" },
  { sector: "Electronics", impact: -0.6, color: "#F59E0B" },
  { sector: "Fertilizers", impact: -0.4, color: "#F59E0B" },
  { sector: "Pharma", impact: +0.3, color: "#22C55E" },
  { sector: "Engineering", impact: +0.5, color: "#22C55E" },
  { sector: "Coal", impact: -0.3, color: "#F59E0B" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const val = payload[0]?.value;
    return (
      <div style={{ background: "rgba(10,22,40,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 8, padding: "8px 12px" }}>
        <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#94A3B8" }}>{label}</p>
        <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 12, color: val >= 0 ? "#22C55E" : "#EF4444", fontWeight: 700 }}>
          GDP Impact: {val > 0 ? "+" : ""}{val}%
        </p>
      </div>
    );
  }
  return null;
};

export function EconomicIndicatorsPage() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}>
          <TrendingUp size={18} color="#22C55E" />
        </div>
        <div>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
            Economic Impact Indicators
          </h1>
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            Macro-economic forecast under current geopolitical conditions
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Inflation Projection", value: "7.1%", change: "↑ 0.9%", color: "#EF4444" },
          { label: "GDP Growth Revised", value: "6.4%", change: "↓ 0.8%", color: "#F59E0B" },
          { label: "Forex Pressure", value: "HIGH", change: "₹84.2/$", color: "#F59E0B" },
          { label: "Industrial Output", value: "91 pts", change: "↓ 12 pts", color: "#3B82F6" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl p-4"
            style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}
          >
            <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569", marginBottom: 6 }}>{item.label}</div>
            <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 22, color: item.color, fontWeight: 700 }}>{item.value}</div>
            <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: item.color, marginTop: 4, opacity: 0.8 }}>{item.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
            Trend Forecasts
          </h2>
          <EconomicIndicators />
        </div>

        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
            GDP Impact by Sector
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={gdpImpactData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} domain={[-2.5, 1]} />
              <YAxis dataKey="sector" type="category" tick={{ fontSize: 10, fill: "#64748B", fontFamily: "Roboto" }} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                {gdpImpactData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 p-3 rounded-lg" style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)" }}>
            <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#94A3B8", lineHeight: 1.6 }}>
              <span style={{ color: "#EF4444", fontWeight: 600 }}>Net GDP Impact: –1.4%</span> — Petroleum disruptions dominate downside risk. Pharmaceutical and engineering exports provide partial offset.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
