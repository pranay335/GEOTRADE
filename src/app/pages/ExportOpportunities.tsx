import { MarketPosition } from "../components/dashboard/MarketPosition";
import { Globe2 } from "lucide-react";

export function ExportOpportunities() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}>
          <Globe2 size={18} color="#22C55E" />
        </div>
        <div>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
            Export Opportunities
          </h1>
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            AI-identified strategic export opportunities from geopolitical shifts
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Opportunities Identified", value: "37", icon: "🎯", color: "#22C55E" },
          { label: "Total Addressable Market", value: "$3.1T", icon: "💰", color: "#3B82F6" },
          { label: "Avg Opportunity Score", value: "75.4", icon: "📊", color: "#F59E0B" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}
          >
            <span style={{ fontSize: 24 }}>{item.icon}</span>
            <div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 22, color: item.color, fontWeight: 700 }}>{item.value}</div>
              <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#475569" }}>{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
            Global Market Position Analysis
          </h2>
          <span className="px-2 py-1 rounded-lg" style={{ background: "rgba(34,197,94,0.1)", color: "#22C55E", fontFamily: "Space Grotesk, sans-serif", fontSize: 10, fontWeight: 600, border: "1px solid rgba(34,197,94,0.2)" }}>
            4 TOP OPPORTUNITIES
          </span>
        </div>
        <MarketPosition />
      </div>
    </div>
  );
}
