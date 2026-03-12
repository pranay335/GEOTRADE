import { useState } from "react";
import { Search, Bell, ChevronDown, RefreshCw, Settings, Menu } from "lucide-react";

const notifications = [
  { id: 1, text: "Red Sea disruption severity elevated to CRITICAL", time: "2m ago", dot: "#EF4444" },
  { id: 2, text: "New trade sanction imposed on 3 corridors", time: "15m ago", dot: "#F59E0B" },
  { id: 3, text: "India pharma exports opportunity score updated", time: "1h ago", dot: "#22C55E" },
  { id: 4, text: "AI model re-trained with latest satellite data", time: "3h ago", dot: "#3B82F6" },
];

export function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  return (
    <header
      className="flex items-center justify-between px-6 gap-4 relative z-50"
      style={{
        height: 60,
        background: "rgba(13,27,53,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(59,130,246,0.12)",
        flexShrink: 0,
      }}
    >
      {/* Left: breadcrumb + time */}
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button 
            className="md:hidden flex items-center justify-center p-1.5 rounded-lg text-blue-400 hover:bg-blue-900/40 transition-colors"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
            onClick={onMenuClick}
            aria-label="Toggle Menu"
          >
            <Menu size={18} />
          </button>
        )}
        <div className="hidden sm:block" style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, color: "#64748B" }}>
          <span style={{ color: "#475569" }}>GeoTrade</span>
          <span style={{ margin: "0 6px", color: "#334155" }}>/</span>
          <span style={{ color: "#94A3B8" }}>Intelligence Dashboard</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}>
          <RefreshCw size={10} color="#22C55E" />
          <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#22C55E" }}>Live</span>
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-sm">
        <div className="relative">
          <Search
            size={14}
            style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#475569" }}
          />
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search global events..."
            style={{
              width: "100%",
              background: "rgba(30,58,138,0.12)",
              border: "1px solid rgba(59,130,246,0.15)",
              borderRadius: 8,
              padding: "7px 12px 7px 32px",
              fontFamily: "Roboto, sans-serif",
              fontSize: 13,
              color: "#94A3B8",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(59,130,246,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(59,130,246,0.15)")}
          />
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3">
        {/* Country Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(30,58,138,0.3)", border: "1px solid rgba(59,130,246,0.25)" }}>
          <span style={{ fontSize: 13 }}>🇮🇳</span>
          <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 12, color: "#93C5FD", fontWeight: 500 }}>India</span>
          <ChevronDown size={12} color="#64748B" />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative flex items-center justify-center rounded-lg transition-colors"
            style={{
              width: 36,
              height: 36,
              background: notifOpen ? "rgba(59,130,246,0.2)" : "rgba(30,58,138,0.2)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <Bell size={15} color="#94A3B8" />
            <span
              className="absolute flex items-center justify-center rounded-full"
              style={{ width: 16, height: 16, background: "#EF4444", top: -4, right: -4, fontFamily: "Space Grotesk", fontSize: 9, color: "#fff", fontWeight: 700 }}
            >
              4
            </span>
          </button>

          {notifOpen && (
            <div
              className="absolute right-0 mt-2 rounded-xl py-2"
              style={{
                width: 300,
                background: "rgba(13,27,53,0.98)",
                border: "1px solid rgba(59,130,246,0.25)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                zIndex: 100,
              }}
            >
              <div className="px-4 py-2 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
                <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#E2E8F0", fontWeight: 600 }}>Alerts</span>
                <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#3B82F6" }}>4 new</span>
              </div>
              {notifications.map((n) => (
                <div key={n.id} className="px-4 py-3 flex gap-3 hover:bg-blue-900/20 cursor-pointer transition-colors">
                  <div className="mt-1.5 rounded-full flex-shrink-0" style={{ width: 6, height: 6, background: n.dot }} />
                  <div>
                    <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#CBD5E1", lineHeight: 1.4 }}>{n.text}</p>
                    <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color: "#475569", marginTop: 2 }}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Settings */}
        <button
          className="flex items-center justify-center rounded-lg transition-colors"
          style={{ width: 36, height: 36, background: "rgba(30,58,138,0.2)", border: "1px solid rgba(59,130,246,0.2)" }}
        >
          <Settings size={15} color="#94A3B8" />
        </button>

        {/* User Avatar */}
        <button className="flex items-center gap-2">
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 34,
              height: 34,
              background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
              fontFamily: "Space Grotesk",
              fontSize: 13,
              color: "#fff",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div>
            <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 12, color: "#E2E8F0", lineHeight: 1.2 }}>Analyst</div>
            <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>Level 3</div>
          </div>
        </button>
      </div>
    </header>
  );
}
