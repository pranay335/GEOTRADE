import { useState } from "react";
import { WorldMap } from "../components/dashboard/WorldMap";
import GeoGlobe from "../components/dashboard/GeoGlobe";
import { DisruptionAlerts } from "../components/dashboard/DisruptionAlerts";
import { SectorImpact } from "../components/dashboard/SectorImpact";
import { SupplyChainRisk } from "../components/dashboard/SupplyChainRisk";
import { EconomicIndicators } from "../components/dashboard/EconomicIndicators";
import { MarketPosition } from "../components/dashboard/MarketPosition";
import { TrendingUp, AlertTriangle, Activity, BarChart3, Shield, Globe2 } from "lucide-react";

const kpiCards = [
  {
    label: "Trade Volume at Risk",
    value: "$487B",
    change: "+12.4%",
    changeDir: "up",
    icon: TrendingUp,
    color: "#EF4444",
    subtext: "vs last quarter",
  },
  {
    label: "Global Risk Index",
    value: "74.2",
    change: "+8.6 pts",
    changeDir: "up",
    icon: AlertTriangle,
    color: "#F59E0B",
    subtext: "Out of 100",
  },
  {
    label: "Active Disruptions",
    value: "23",
    change: "+5 this week",
    changeDir: "up",
    icon: Activity,
    color: "#3B82F6",
    subtext: "Globally tracked",
  },
  {
    label: "GDP Impact Estimate",
    value: "–0.8%",
    change: "Revised up",
    changeDir: "neutral",
    icon: BarChart3,
    color: "#A855F7",
    subtext: "India FY25 outlook",
  },
  {
    label: "Supply Chains Impacted",
    value: "142",
    change: "+18 new",
    changeDir: "up",
    icon: Shield,
    color: "#F59E0B",
    subtext: "Across 12 sectors",
  },
  {
    label: "Export Opportunities",
    value: "37",
    change: "+4 identified",
    changeDir: "down",
    icon: Globe2,
    color: "#22C55E",
    subtext: "AI-identified",
  },
];

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{
        background: "rgba(13,27,53,0.6)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(59,130,246,0.15)",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle, badge }: { title: string; subtitle?: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#475569", marginTop: 2 }}>{subtitle}</p>
        )}
      </div>
      {badge && (
        <span
          className="px-2 py-1 rounded-lg"
          style={{
            background: "rgba(59,130,246,0.12)",
            color: "#60A5FA",
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 10,
            fontWeight: 600,
            border: "1px solid rgba(59,130,246,0.2)",
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

export function Dashboard() {
  const [view3D, setView3D] = useState(true);
  return (
    <div className="p-6 flex flex-col gap-5" style={{ minHeight: "100%" }}>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <GlassCard key={card.label}>
              <div
                className="p-4 rounded-2xl transition-all duration-200"
                style={{ cursor: "pointer" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${card.color}40`;
                  (e.currentTarget as HTMLDivElement).style.background = `${card.color}08`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "transparent";
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className="flex items-center justify-center rounded-lg"
                    style={{ width: 30, height: 30, background: `${card.color}18`, border: `1px solid ${card.color}30` }}
                  >
                    <Icon size={14} color={card.color} />
                  </div>
                  <span
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontSize: 10,
                      color: card.changeDir === "down" ? "#22C55E" : card.changeDir === "up" ? "#EF4444" : "#F59E0B",
                      fontWeight: 600,
                    }}
                  >
                    {card.change}
                  </span>
                </div>
                <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 20, color: card.color, fontWeight: 700, lineHeight: 1 }}>
                  {card.value}
                </div>
                <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569", marginTop: 4, lineHeight: 1.3 }}>
                  {card.label}
                </div>
                <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#334155", marginTop: 2 }}>
                  {card.subtext}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* World Map */}
      <GlassCard>
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
                India Trade Intelligence Map
              </h2>
              <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#475569", marginTop: 2 }}>
                India's trade routes, port infrastructure & disruption monitoring
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* LIVE badge */}
              <span
                className="px-2 py-1 rounded-lg"
                style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", fontFamily: "Space Grotesk, sans-serif", fontSize: 10, fontWeight: 600, border: "1px solid rgba(59,130,246,0.2)" }}
              >
                LIVE
              </span>
              {/* 3D / 2D toggle pill */}
              <div
                style={{ display: "flex", background: "rgba(15,23,42,0.8)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 8, padding: 3, gap: 2 }}
              >
                <button
                  onClick={() => setView3D(true)}
                  style={{
                    padding: "4px 14px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: "none", transition: "all 0.2s",
                    background: view3D ? "rgba(59,130,246,0.25)" : "transparent",
                    color: view3D ? "#93c5fd" : "#475569",
                    boxShadow: view3D ? "0 0 10px rgba(59,130,246,0.2)" : "none",
                  }}
                >
                  🌐 3D Globe
                </button>
                <button
                  onClick={() => setView3D(false)}
                  style={{
                    padding: "4px 14px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: "none", transition: "all 0.2s",
                    background: !view3D ? "rgba(34,197,94,0.18)" : "transparent",
                    color: !view3D ? "#4ade80" : "#475569",
                    boxShadow: !view3D ? "0 0 10px rgba(34,197,94,0.15)" : "none",
                  }}
                >
                  🗺 2D Map
                </button>
              </div>
            </div>
          </div>
          {view3D ? <GeoGlobe /> : <WorldMap />}
        </div>
      </GlassCard>

      {/* Disruption Alerts + Sector Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard>
          <div className="p-5">
            <SectionHeader
              title="Global Disruption Alerts"
              subtitle="AI-curated high-impact event feed"
              badge="5 ACTIVE"
            />
            <DisruptionAlerts />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-5">
            <SectionHeader
              title="India Sector Impact Analysis"
              subtitle="Risk exposure by import/export sector"
              badge="6 SECTORS"
            />
            <SectorImpact />
          </div>
        </GlassCard>
      </div>

      {/* Supply Chain Risk + Economic Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard>
          <div className="p-5">
            <SectionHeader
              title="Supply Chain Risk Analysis"
              subtitle="Major maritime corridor risk assessment"
              badge="4 CORRIDORS"
            />
            <SupplyChainRisk />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-5">
            <SectionHeader
              title="Economic Impact Indicators"
              subtitle="Macro-economic pressure forecasts"
              badge="AI FORECAST"
            />
            <EconomicIndicators />
          </div>
        </GlassCard>
      </div>

      {/* Market Position */}
      <GlassCard>
        <div className="p-5">
          <SectionHeader
            title="Global Market Position Analysis"
            subtitle="India's strategic export opportunities identified by AI intelligence"
            badge="4 OPPORTUNITIES"
          />
          <MarketPosition />
        </div>
      </GlassCard>

      {/* Footer status bar */}
      <div
        className="flex items-center justify-between px-4 py-2 rounded-xl"
        style={{ background: "rgba(13,27,53,0.4)", border: "1px solid rgba(59,130,246,0.1)" }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="rounded-full" style={{ width: 5, height: 5, background: "#22C55E" }} />
            <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>Data refreshed: 2 min ago</span>
          </div>
          <span style={{ color: "#1E3A8A" }}>|</span>
          <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>Sources: 847 global feeds</span>
          <span style={{ color: "#1E3A8A" }}>|</span>
          <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>AI Model: GeoTrade v3.2.1</span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#64748B" }}>
            Last full scan: March 11, 2026 — 09:42 IST
          </span>
        </div>
      </div>
    </div>
  );
}
