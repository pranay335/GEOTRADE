import { NavLink } from "react-router";
import {
  LayoutDashboard,
  AlertTriangle,
  GitBranch,
  BarChart3,
  TrendingUp,
  Globe2,
  Database,
  Zap,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/disruptions", label: "Global Disruptions", icon: AlertTriangle },
  { to: "/supply-chain", label: "Supply Chain Risk", icon: GitBranch },
  { to: "/sector-impact", label: "Sector Impact", icon: BarChart3 },
  { to: "/economic-indicators", label: "Economic Indicators", icon: TrendingUp },
  { to: "/export-opportunities", label: "Export Opportunities", icon: Globe2 },
  { to: "/data-sources", label: "Data Sources", icon: Database },
];

export function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: 240,
        background: "linear-gradient(180deg, #0d1b35 0%, #0a1628 100%)",
        borderRight: "1px solid rgba(59,130,246,0.15)",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
        <div
          className="flex items-center justify-center rounded-lg"
          style={{ width: 36, height: 36, background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}
        >
          <Zap size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 13, color: "#E2E8F0", lineHeight: 1.2 }}>
            GeoTrade
          </div>
          <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#64748B", letterSpacing: "0.08em" }}>
            INTELLIGENCE
          </div>
        </div>
      </div>

      {/* AI Status */}
      <div className="mx-4 my-4 flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
        <div className="relative flex items-center justify-center" style={{ width: 8, height: 8 }}>
          <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: "#22C55E" }} />
          <span className="relative inline-flex rounded-full" style={{ width: 6, height: 6, background: "#22C55E" }} />
        </div>
        <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#22C55E" }}>AI Engine Active</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 pb-4">
        <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569", letterSpacing: "0.1em", padding: "8px 12px 6px" }}>
          NAVIGATION
        </div>
        <ul className="flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => onClose?.()}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive ? "active-nav-item" : "inactive-nav-item"
                  }`
                }
                style={({ isActive }) => ({
                  background: isActive ? "linear-gradient(135deg, rgba(30,58,138,0.6), rgba(59,130,246,0.2))" : "transparent",
                  border: isActive ? "1px solid rgba(59,130,246,0.3)" : "1px solid transparent",
                  textDecoration: "none",
                })}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={16}
                      style={{ color: isActive ? "#3B82F6" : "#64748B", transition: "color 0.2s", flexShrink: 0 }}
                    />
                    <span
                      style={{
                        fontFamily: "Roboto, sans-serif",
                        fontSize: 13,
                        color: isActive ? "#E2E8F0" : "#94A3B8",
                        fontWeight: isActive ? 500 : 400,
                        transition: "color 0.2s",
                        flex: 1,
                      }}
                    >
                      {label}
                    </span>
                    {isActive && <ChevronRight size={12} color="#3B82F6" />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* India Focus Badge */}
      <div className="mx-4 mb-5 p-3 rounded-lg" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
        <div className="flex items-center gap-2 mb-1">
          <span style={{ fontSize: 14 }}>🇮🇳</span>
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#3B82F6", fontWeight: 600 }}>India Focus</span>
        </div>
        <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#64748B", lineHeight: 1.4 }}>
          Monitoring 847 geopolitical events impacting Indian trade corridors
        </p>
      </div>
    </aside>
  );
}
