import { Database, CheckCircle, Clock, RefreshCw } from "lucide-react";

const sources = [
  { name: "UN Comtrade", category: "Trade Data", status: "active", lastSync: "2 min ago", records: "2.4M", coverage: "196 countries", color: "#22C55E" },
  { name: "IMF World Economic Outlook", category: "Economic Data", status: "active", lastSync: "1 hr ago", records: "450K", coverage: "189 countries", color: "#22C55E" },
  { name: "Reuters / Bloomberg News API", category: "News & Events", status: "active", lastSync: "30 sec ago", records: "12K/day", coverage: "Global", color: "#22C55E" },
  { name: "MarineTraffic AIS Data", category: "Maritime", status: "active", lastSync: "1 min ago", records: "6M vessels", coverage: "Global Oceans", color: "#22C55E" },
  { name: "US EIA Energy Data", category: "Energy", status: "active", lastSync: "4 hr ago", records: "890K", coverage: "Global energy", color: "#22C55E" },
  { name: "World Bank Trade Statistics", category: "Trade Data", status: "syncing", lastSync: "12 hr ago", records: "1.8M", coverage: "190 countries", color: "#F59E0B" },
  { name: "ACLED Conflict Monitor", category: "Conflict Data", status: "active", lastSync: "15 min ago", records: "480K events", coverage: "Global conflict zones", color: "#22C55E" },
  { name: "Satellite Imagery — Maxar", category: "Geospatial", status: "active", lastSync: "6 hr ago", records: "3.2M tiles", coverage: "Key corridors", color: "#22C55E" },
  { name: "India DGFT Export Data", category: "India Trade", status: "active", lastSync: "24 hr ago", records: "840K", coverage: "India exports", color: "#22C55E" },
  { name: "Social Media Sentiment API", category: "Intelligence", status: "syncing", lastSync: "5 min ago", records: "2M/day", coverage: "40 languages", color: "#F59E0B" },
];

const pipeline = [
  { stage: "Global Data Sources", count: "847 feeds", color: "#3B82F6" },
  { stage: "Data Ingestion", count: "12.4M records/day", color: "#6366F1" },
  { stage: "Data Processing", count: "NLP + Normalization", color: "#8B5CF6" },
  { stage: "AI Intelligence Engine", count: "GeoTrade v3.2.1", color: "#A855F7" },
  { stage: "Intelligence Dashboard", count: "Real-time output", color: "#22C55E" },
];

export function DataSources() {
  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)" }}>
          <Database size={18} color="#3B82F6" />
        </div>
        <div>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
            Data Sources & AI Pipeline
          </h1>
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            System architecture: data ingestion → processing → AI engine → dashboard
          </p>
        </div>
      </div>

      {/* Pipeline visualization */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, marginBottom: 20, marginTop: 0 }}>
          Intelligence Pipeline
        </h2>
        <div className="flex items-center gap-2">
          {pipeline.map((step, i) => (
            <div key={step.stage} className="flex items-center gap-2 flex-1">
              <div
                className="flex-1 rounded-xl p-4 flex flex-col items-center text-center"
                style={{
                  background: `linear-gradient(135deg, ${step.color}12, rgba(13,27,53,0.8))`,
                  border: `1px solid ${step.color}30`,
                  minHeight: 90,
                  justifyContent: "center",
                }}
              >
                <div
                  className="rounded-full mb-2"
                  style={{ width: 8, height: 8, background: step.color, boxShadow: `0 0 8px ${step.color}60` }}
                />
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 10, color: "#E2E8F0", fontWeight: 600, lineHeight: 1.3 }}>
                  {step.stage}
                </div>
                <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 9, color: step.color, marginTop: 4 }}>
                  {step.count}
                </div>
              </div>
              {i < pipeline.length - 1 && (
                <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
                  {[0, 1, 2].map((j) => (
                    <div key={j} className="rounded-full" style={{ width: 4, height: 4, background: "#1E3A8A" }} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Data Sources table */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
            Connected Data Sources
          </h2>
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#22C55E" }}>8 active</span>
            <span style={{ color: "#1E3A8A" }}>|</span>
            <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#F59E0B" }}>2 syncing</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {/* Header */}
          <div className="grid grid-cols-6 px-3 py-1" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
            {["Source", "Category", "Status", "Last Sync", "Records", "Coverage"].map((h) => (
              <span key={h} style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#475569", fontWeight: 600 }}>{h}</span>
            ))}
          </div>

          {sources.map((source) => (
            <div
              key={source.name}
              className="grid grid-cols-6 px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
              style={{ border: "1px solid transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(30,58,138,0.15)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(59,130,246,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "transparent";
                (e.currentTarget as HTMLDivElement).style.borderColor = "transparent";
              }}
            >
              <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#CBD5E1", fontWeight: 500 }}>{source.name}</span>
              <span className="px-2 py-0.5 rounded self-start" style={{ background: "rgba(59,130,246,0.1)", color: "#60A5FA", fontFamily: "Roboto, sans-serif", fontSize: 9, height: "fit-content" }}>
                {source.category}
              </span>
              <div className="flex items-center gap-1.5">
                {source.status === "active" ? (
                  <CheckCircle size={11} color="#22C55E" />
                ) : (
                  <RefreshCw size={11} color="#F59E0B" className="animate-spin" />
                )}
                <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: source.color }}>{source.status}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={9} color="#475569" />
                <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#64748B" }}>{source.lastSync}</span>
              </div>
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#94A3B8" }}>{source.records}</span>
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#64748B" }}>{source.coverage}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
