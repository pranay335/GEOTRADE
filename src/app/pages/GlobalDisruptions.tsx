import { useState } from "react";
import { WorldMap } from "../components/dashboard/WorldMap";
import GeoGlobe from "../components/dashboard/GeoGlobe";
import { DisruptionAlerts } from "../components/dashboard/DisruptionAlerts";
import { AlertTriangle, Download } from "lucide-react";

const filterOptions = ["All", "CRITICAL", "HIGH", "MEDIUM", "LOW"];

export function GlobalDisruptions() {
  const [view3D, setView3D] = useState(true);
  return (
    <div className="p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <AlertTriangle size={18} color="#EF4444" />
          </div>
          <div>
            <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 18, color: "#E2E8F0", fontWeight: 700, margin: 0 }}>
              Global Disruption Monitor
            </h1>
            <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
              Real-time geopolitical event tracking and impact analysis
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {filterOptions.map((f) => (
            <button
              key={f}
              className="px-3 py-1.5 rounded-lg transition-colors"
              style={{
                background: f === "All" ? "rgba(59,130,246,0.2)" : "rgba(30,58,138,0.15)",
                border: `1px solid ${f === "All" ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)"}`,
                color: f === "All" ? "#60A5FA" : "#64748B",
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              {f}
            </button>
          ))}
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
            style={{ background: "rgba(30,58,138,0.2)", border: "1px solid rgba(59,130,246,0.2)", color: "#94A3B8", fontFamily: "Roboto, sans-serif", fontSize: 11, cursor: "pointer" }}
          >
            <Download size={12} />
            Export
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
              Live Event Map
            </h2>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
              <div className="rounded-full animate-pulse" style={{ width: 6, height: 6, background: "#EF4444" }} />
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#EF4444" }}>23 Active Events</span>
            </div>
          </div>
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
        {view3D ? <GeoGlobe /> : <WorldMap />}
      </div>

      {/* Alerts */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(13,27,53,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 600, margin: 0 }}>
            Active Alert Feed
          </h2>
          <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#475569" }}>Showing 5 of 23 events</span>
        </div>
        <DisruptionAlerts />
      </div>
    </div>
  );
}
