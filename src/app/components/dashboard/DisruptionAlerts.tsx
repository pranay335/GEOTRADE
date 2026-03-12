import { useState } from "react";
import { AlertTriangle, Ship, Flame, Ban, Anchor, ChevronRight, Clock } from "lucide-react";

const alerts = [
  {
    id: 1,
    title: "Red Sea Shipping Disruption",
    icon: Ship,
    severity: "CRITICAL",
    color: "#EF4444",
    time: "2 min ago",
    route: "Suez Canal → Indian Ocean",
    description: "Houthi forces launched drone attacks on 3 commercial vessels. Major shipping lines diverting via Cape of Good Hope.",
    impacted: "+18% freight costs",
    tags: ["Energy", "Shipping"],
  },
  {
    id: 2,
    title: "Oil Price Surge",
    icon: Flame,
    severity: "HIGH",
    color: "#F59E0B",
    time: "15 min ago",
    route: "Strait of Hormuz → Persian Gulf",
    description: "Brent crude up 4.2% following Iran's threat to close Strait of Hormuz. India's petroleum import costs elevated.",
    impacted: "+$6.4/bbl WTI",
    tags: ["Petroleum", "Energy"],
  },
  {
    id: 3,
    title: "Trade Sanctions Update",
    icon: Ban,
    severity: "HIGH",
    color: "#F59E0B",
    time: "1 hr ago",
    route: "Russia–EU Trade Corridor",
    description: "New EU sanctions on Russian fertilizer exports affecting India's alternative sourcing via Turkey and CIS.",
    impacted: "12 countries affected",
    tags: ["Fertilizers", "Trade Policy"],
  },
  {
    id: 4,
    title: "Port Congestion — Shanghai",
    icon: Anchor,
    severity: "MEDIUM",
    color: "#3B82F6",
    time: "3 hr ago",
    route: "Shanghai → Mumbai (Trans-Indian Ocean)",
    description: "Severe congestion at Shanghai port causing 6–8 day delays. Electronics and pharma supply chains impacted.",
    impacted: "6–8 day delay",
    tags: ["Electronics", "Pharma"],
  },
  {
    id: 5,
    title: "South China Sea Tensions",
    icon: AlertTriangle,
    severity: "MEDIUM",
    color: "#3B82F6",
    time: "5 hr ago",
    route: "South China Sea → Malacca Strait",
    description: "Increased naval patrols affecting commercial shipping routes. Minor delays reported for eastbound vessels.",
    impacted: "3% rerouting cost",
    tags: ["Maritime", "Semiconductors"],
  },
];

export function DisruptionAlerts() {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="flex flex-col gap-2">
      {alerts.map((alert) => {
        const Icon = alert.icon;
        const isExpanded = expanded === alert.id;
        return (
          <div
            key={alert.id}
            onClick={() => setExpanded(isExpanded ? null : alert.id)}
            className="rounded-xl cursor-pointer transition-all duration-200"
            style={{
              background: isExpanded
                ? `linear-gradient(135deg, ${alert.color}12, rgba(30,58,138,0.15))`
                : "rgba(15,23,42,0.6)",
              border: `1px solid ${isExpanded ? alert.color + "35" : "rgba(59,130,246,0.12)"}`,
              padding: "12px 14px",
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="flex items-center justify-center rounded-lg flex-shrink-0"
                style={{ width: 32, height: 32, background: `${alert.color}18`, border: `1px solid ${alert.color}30`, marginTop: 1 }}
              >
                <Icon size={14} color={alert.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#E2E8F0", fontWeight: 600, lineHeight: 1.3 }}
                  >
                    {alert.title}
                  </span>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span
                      className="px-2 py-0.5 rounded"
                      style={{
                        background: `${alert.color}20`,
                        color: alert.color,
                        fontFamily: "Space Grotesk, sans-serif",
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {alert.severity}
                    </span>
                    <ChevronRight
                      size={12}
                      color="#64748B"
                      style={{ transform: isExpanded ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={9} color="#475569" />
                  <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569" }}>{alert.time}</span>
                  <span style={{ color: "#334155" }}>•</span>
                  <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#3B82F6" }}>{alert.route}</span>
                </div>
              </div>
            </div>

            {isExpanded && (
              <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${alert.color}15` }}>
                <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#94A3B8", lineHeight: 1.6, marginBottom: 8 }}>
                  {alert.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {alert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded"
                        style={{
                          background: "rgba(59,130,246,0.1)",
                          color: "#60A5FA",
                          fontFamily: "Roboto, sans-serif",
                          fontSize: 10,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className="px-2 py-0.5 rounded"
                    style={{
                      background: `${alert.color}15`,
                      color: alert.color,
                      fontFamily: "Space Grotesk, sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {alert.impacted}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
