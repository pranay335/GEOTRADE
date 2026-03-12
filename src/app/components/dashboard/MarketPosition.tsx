import { TrendingUp, Globe2, Target, Users } from "lucide-react";

const opportunities = [
  {
    id: 1,
    title: "Pharmaceutical Exports",
    subtitle: "Generic Drug Supply Gap",
    icon: "💊",
    demand: 94,
    opportunityScore: 88,
    marketSize: "$640B",
    growth: "+22%",
    competitors: ["China", "Germany", "USA"],
    competitorFlags: ["🇨🇳", "🇩🇪", "🇺🇸"],
    description: "China's pharma exports face sanctions creating massive gap in generic drug supply to Africa, Southeast Asia, and LATAM.",
    color: "#22C55E",
    status: "OPPORTUNITY",
    regions: ["Africa", "SE Asia", "LATAM"],
  },
  {
    id: 2,
    title: "Engineering Goods",
    subtitle: "Infrastructure Build-out",
    icon: "⚙️",
    demand: 82,
    opportunityScore: 76,
    marketSize: "$1.1T",
    growth: "+18%",
    competitors: ["China", "Japan", "Germany"],
    competitorFlags: ["🇨🇳", "🇯🇵", "🇩🇪"],
    description: "Africa and Middle East infrastructure boom creating demand for Indian engineering exports, especially in energy and transport.",
    color: "#3B82F6",
    status: "HIGH DEMAND",
    regions: ["Africa", "Middle East", "CIS"],
  },
  {
    id: 3,
    title: "Electronics Market Gap",
    subtitle: "China+1 Strategy",
    icon: "💻",
    demand: 71,
    opportunityScore: 65,
    marketSize: "$860B",
    growth: "+14%",
    competitors: ["Vietnam", "Taiwan", "South Korea"],
    competitorFlags: ["🇻🇳", "🇹🇼", "🇰🇷"],
    description: "Global companies diversifying from China are increasingly looking at India for electronics manufacturing expansion.",
    color: "#A855F7",
    status: "EMERGING",
    regions: ["USA", "EU", "Japan"],
  },
  {
    id: 4,
    title: "Textiles & Apparel",
    subtitle: "Diversification from China",
    icon: "👔",
    demand: 68,
    opportunityScore: 72,
    marketSize: "$480B",
    growth: "+11%",
    competitors: ["Bangladesh", "Vietnam", "Cambodia"],
    competitorFlags: ["🇧🇩", "🇻🇳", "🇰🇭"],
    description: "Western brands shifting sourcing away from China creating opportunity for Indian textile exporters in premium segments.",
    color: "#F59E0B",
    status: "GROWING",
    regions: ["USA", "EU", "UK"],
  },
];

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1" style={{ height: 4, background: "rgba(30,58,138,0.3)", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${value}%`,
            background: `linear-gradient(90deg, ${color}60, ${color})`,
            borderRadius: 2,
            transition: "width 1.2s ease",
          }}
        />
      </div>
      <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 10, color, fontWeight: 600, minWidth: 26 }}>{value}</span>
    </div>
  );
}

export function MarketPosition() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {opportunities.map((opp) => (
        <div
          key={opp.id}
          className="rounded-xl p-4 transition-all duration-200"
          style={{
            background: `linear-gradient(135deg, rgba(15,23,42,0.8), ${opp.color}08)`,
            border: `1px solid ${opp.color}25`,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `${opp.color}50`;
            (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `${opp.color}25`;
            (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start gap-2">
              <span style={{ fontSize: 20 }}>{opp.icon}</span>
              <div>
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 13, color: "#E2E8F0", fontWeight: 600, lineHeight: 1.3 }}>
                  {opp.title}
                </div>
                <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#64748B", marginTop: 1 }}>
                  {opp.subtitle}
                </div>
              </div>
            </div>
            <span
              className="px-2 py-0.5 rounded"
              style={{
                background: `${opp.color}18`,
                color: opp.color,
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 9,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {opp.status}
            </span>
          </div>

          {/* Description */}
          <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#64748B", lineHeight: 1.5, marginBottom: 12 }}>
            {opp.description}
          </p>

          {/* Metrics */}
          <div className="flex gap-4 mb-3">
            <div>
              <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#475569", marginBottom: 2 }}>Market Size</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 14, color: "#E2E8F0", fontWeight: 700 }}>{opp.marketSize}</div>
            </div>
            <div>
              <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#475569", marginBottom: 2 }}>YoY Growth</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 14, color: "#22C55E", fontWeight: 700 }}>{opp.growth}</div>
            </div>
          </div>

          {/* Scores */}
          <div className="flex flex-col gap-1.5 mb-3">
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569", minWidth: 80 }}>Demand</span>
              <ScoreBar value={opp.demand} color={opp.color} />
            </div>
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 10, color: "#475569", minWidth: 80 }}>Opportunity</span>
              <ScoreBar value={opp.opportunityScore} color={opp.color} />
            </div>
          </div>

          {/* Competitors + Regions */}
          <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
            <div className="flex items-center gap-1">
              <Users size={10} color="#475569" />
              <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#475569" }}>Competitors:</span>
              <div className="flex items-center gap-0.5">
                {opp.competitorFlags.map((flag, i) => (
                  <span key={i} style={{ fontSize: 11 }}>{flag}</span>
                ))}
              </div>
            </div>
            <div className="flex gap-1">
              {opp.regions.slice(0, 2).map((region) => (
                <span
                  key={region}
                  className="px-1.5 py-0.5 rounded"
                  style={{ background: "rgba(59,130,246,0.1)", color: "#60A5FA", fontFamily: "Roboto, sans-serif", fontSize: 9 }}
                >
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
