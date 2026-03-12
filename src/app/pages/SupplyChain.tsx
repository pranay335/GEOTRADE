import { SupplyChainRisk } from "../components/dashboard/SupplyChainRisk";
import { GitBranch } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const corridorData = [
  { name: "Red Sea", risk: 92, volume: 1200, color: "#EF4444" },
  { name: "Hormuz", risk: 74, volume: 830, color: "#F59E0B" },
  { name: "S.China Sea", risk: 58, volume: 3400, color: "#F59E0B" },
  { name: "Malacca", risk: 34, volume: 800, color: "#22C55E" },
  { name: "Black Sea", risk: 81, volume: 280, color: "#EF4444" },
  { name: "Taiwan Str.", risk: 55, volume: 600, color: "#F59E0B" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "rgba(10,22,40,0.95)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 8, padding: "8px 12px" }}>
        <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#94A3B8" }}>{label}</p>
        <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 12, color: "#3B82F6", fontWeight: 700 }}>
          Risk: {payload[0]?.value}%
        </p>
      </div>
    );
  }
  return null;
};

export function SupplyChain() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)" }}>
          <GitBranch size={18} color="#3B82F6" />
        </div>
        <div>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
            Supply Chain Risk Analysis
          </h1>
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            Maritime corridor risk assessment and flow monitoring
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
            Corridor Risk Gauges
          </h2>
          <SupplyChainRisk />
        </div>

        <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
            Risk by Trade Corridor
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={corridorData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="risk" radius={[4, 4, 0, 0]}>
                {corridorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Flow diagram legend */}
          <div className="mt-4 p-3 rounded-lg" style={{ background: "rgba(30,58,138,0.1)", border: "1px solid rgba(59,130,246,0.1)" }}>
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#E2E8F0", fontWeight: 600, marginBottom: 8 }}>
              India's Critical Corridor Dependencies
            </p>
            {[
              { name: "Red Sea → 35% of India's crude oil", risk: "CRITICAL", color: "#EF4444" },
              { name: "Malacca → 80% of East Asia trade", risk: "NORMAL", color: "#22C55E" },
              { name: "Hormuz → 60% of LNG imports", risk: "HIGH", color: "#F59E0B" },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between py-1.5" style={{ borderBottom: "1px solid rgba(59,130,246,0.07)" }}>
                <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#94A3B8" }}>{item.name}</span>
                <span className="px-2 py-0.5 rounded" style={{ background: `${item.color}15`, color: item.color, fontFamily: "Space Grotesk, sans-serif", fontSize: 9, fontWeight: 700 }}>
                  {item.risk}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
