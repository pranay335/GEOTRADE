import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, Tooltip } from "react-leaflet";
import { useEffect, useState, useRef } from "react";
import "leaflet/dist/leaflet.css";

// ─── CATEGORIES ─────────────────────────────────────────────────────────────
type Category = "all" | "trade" | "shipping" | "energy" | "sanctions" | "ports";
const categories: { key: Category; label: string; color: string }[] = [
  { key: "all", label: "All", color: "#E2E8F0" },
  { key: "trade", label: "Trade", color: "#3B82F6" },
  { key: "shipping", label: "Shipping", color: "#F59E0B" },
  { key: "energy", label: "Energy", color: "#EF4444" },
  { key: "sanctions", label: "Sanctions", color: "#A855F7" },
  { key: "ports", label: "Ports", color: "#F97316" },
];

// ─── LIVE NEWS FEED (liveuamap-style timestamped events) ─────────────────────
const liveEvents = [
  { id: 1, lat: 12.5, lon: 43.5, title: "Red Sea: Houthi forces fire anti-ship missiles at 2 commercial tankers bound for India", time: "8 min ago", severity: "CRITICAL", category: "shipping" as Category, color: "#EF4444", source: "Reuters", detail: "Both vessels carrying refined petroleum for Indian Oil Corp diverted via Cape of Good Hope, adding 12 days transit." },
  { id: 2, lat: 18.94, lon: 72.83, title: "JNPT Mumbai reports 48-hour vessel berthing delays amid record container volume", time: "23 min ago", severity: "HIGH", category: "ports" as Category, color: "#F59E0B", source: "Shipping Gazette", detail: "India's largest container port handling 6.2M TEUs; congestion surcharge of $250/TEU imposed by major lines." },
  { id: 3, lat: 26, lon: 56, title: "Iran naval exercises in Strait of Hormuz — India crude oil tankers rerouted", time: "1 hour ago", severity: "HIGH", category: "energy" as Category, color: "#EF4444", source: "Al Jazeera", detail: "60% of India's crude oil imports transit Hormuz. IOCL rerouting 4 VLCCs via longer Oman route." },
  { id: 4, lat: 31.2, lon: 121.5, title: "China imposes new anti-dumping duties on Indian steel exports, rates up to 38%", time: "2 hours ago", severity: "HIGH", category: "sanctions" as Category, color: "#A855F7", source: "MOFCOM", detail: "Affects $2.4B in Indian steel exports. Indian Steel Ministry evaluating WTO dispute filing." },
  { id: 5, lat: 30, lon: 32, title: "Suez Canal Authority raises transit fees 15% for Asia-bound vessels", time: "3 hours ago", severity: "HIGH", category: "trade" as Category, color: "#F59E0B", source: "SCA Official", detail: "Annual cost increase of $1.2B for India-Europe trade corridor. FIEO calls for government intervention." },
  { id: 6, lat: 22.74, lon: 69.72, title: "Mundra Port sets record: 14.5M tonnes cargo handled in Q3 FY26", time: "4 hours ago", severity: "LOW", category: "ports" as Category, color: "#22C55E", source: "Adani Ports", detail: "Mundra overtakes JNPT as India's busiest port by tonnage. Key gateway for Gujarat chemical exports." },
  { id: 7, lat: 1.3, lon: 104, title: "Malacca Strait: 3 vessel pile-up blocks eastbound lane for 18 hours", time: "5 hours ago", severity: "MEDIUM", category: "shipping" as Category, color: "#F59E0B", source: "MarineTraffic", detail: "68 vessels queued including 5 India-bound container ships from China and South Korea." },
  { id: 8, lat: 6.9, lon: 79.8, title: "Colombo transshipment delays worsening — Indian cargo backlog at 12,000 TEUs", time: "6 hours ago", severity: "HIGH", category: "shipping" as Category, color: "#EF4444", source: "SLPA", detail: "30% of India's container trade transships via Colombo. Vizhinjam port fast-tracked as alternative." },
  { id: 9, lat: 38.9, lon: -77, title: "US extends India GSP review — $6.3B in preferential exports at risk", time: "7 hours ago", severity: "MEDIUM", category: "sanctions" as Category, color: "#A855F7", source: "USTR", detail: "Key sectors: gems & jewelry ($1.8B), organic chemicals ($980M), engineering goods ($1.2B)." },
  { id: 10, lat: 52.4, lon: 4.9, title: "EU Carbon Border Adjustment Mechanism Phase 2 starts — Indian steel, aluminum hit", time: "9 hours ago", severity: "HIGH", category: "trade" as Category, color: "#3B82F6", source: "European Commission", detail: "Indian exporters face €45-80/tonne carbon levy. Estimated $3.8B annual impact on Indian exports." },
  { id: 11, lat: 24.5, lon: 54.6, title: "UAE-India CEPA trade crosses $100B milestone — new digital trade chapter signed", time: "11 hours ago", severity: "LOW", category: "trade" as Category, color: "#22C55E", source: "MEA India", detail: "Bilateral trade up 16% YoY. New provisions for fintech, e-commerce, and digital services." },
  { id: 12, lat: 13.08, lon: 80.29, title: "Chennai Port: Hyundai & Kia auto exports up 32% — capacity expansion approved", time: "14 hours ago", severity: "LOW", category: "ports" as Category, color: "#22C55E", source: "Chennai Port Trust", detail: "Ro-Ro terminal handling record 450,000 vehicles/year. $200M expansion for EV export facility." },
  { id: 13, lat: 24.7, lon: 46.7, title: "Saudi Arabia cuts crude oil OSP to Asia by $2.30/barrel — India benefits", time: "18 hours ago", severity: "MEDIUM", category: "energy" as Category, color: "#22C55E", source: "Saudi Aramco", detail: "India's oil import bill expected to reduce by $850M annually. IOC, BPCL increasing Saudi crude intake." },
  { id: 14, lat: 46, lon: 33, title: "Black Sea grain corridor extended — India wheat import options widen", time: "1 day ago", severity: "MEDIUM", category: "trade" as Category, color: "#3B82F6", source: "UN", detail: "India can now source Ukrainian wheat at 8% below Australian benchmark. FCI evaluating tenders." },
  { id: 15, lat: 9.97, lon: 76.27, title: "Cochin Shipyard delivers India's first hydrogen-powered coastal vessel", time: "1 day ago", severity: "LOW", category: "shipping" as Category, color: "#22C55E", source: "PIB India", detail: "Part of India's Green Maritime initiative. Vessel to operate Kochi-Lakshadweep island route." },
];

// ─── INDIA'S TOP TRADE PARTNERS ─────────────────────────────────────────────
const tradePartners = [
  { id: "usa", name: "United States", lat: 38.9, lon: -77.0, exports: "$87.8B", imports: "$50.2B", balance: "+$37.6B", rank: 1, color: "#3B82F6" },
  { id: "uae", name: "UAE", lat: 24.5, lon: 54.6, exports: "$35.6B", imports: "$49.3B", balance: "−$13.7B", rank: 2, color: "#F59E0B" },
  { id: "china", name: "China", lat: 31.2, lon: 121.5, exports: "$16.7B", imports: "$101.8B", balance: "−$85.1B", rank: 3, color: "#EF4444" },
  { id: "saudi", name: "Saudi Arabia", lat: 24.7, lon: 46.7, exports: "$11.6B", imports: "$42.1B", balance: "−$30.5B", rank: 4, color: "#F59E0B" },
  { id: "netherlands", name: "Netherlands", lat: 52.4, lon: 4.9, exports: "$17.3B", imports: "$5.8B", balance: "+$11.5B", rank: 5, color: "#22C55E" },
  { id: "singapore", name: "Singapore", lat: 1.35, lon: 103.82, exports: "$14.2B", imports: "$18.7B", balance: "−$4.5B", rank: 6, color: "#8B5CF6" },
  { id: "uk", name: "United Kingdom", lat: 51.5, lon: -0.12, exports: "$13.4B", imports: "$7.2B", balance: "+$6.2B", rank: 7, color: "#22C55E" },
  { id: "germany", name: "Germany", lat: 52.5, lon: 13.4, exports: "$10.5B", imports: "$14.9B", balance: "−$4.4B", rank: 8, color: "#3B82F6" },
  { id: "bangladesh", name: "Bangladesh", lat: 23.7, lon: 90.4, exports: "$13.6B", imports: "$2.0B", balance: "+$11.6B", rank: 9, color: "#22C55E" },
  { id: "australia", name: "Australia", lat: -33.87, lon: 151.2, exports: "$7.8B", imports: "$19.4B", balance: "−$11.6B", rank: 10, color: "#F59E0B" },
];

const INDIA_HUB: [number, number] = [19.5, 73.5];

const tradeRoutePoints: Record<string, [number, number][]> = {
  usa: [INDIA_HUB, [18, 65], [14, 50], [12, 43], [30, 32], [36, 15], [38, -10], [36, -40], [38, -60], [38.9, -77]],
  uae: [INDIA_HUB, [22, 66], [24.5, 54.6]],
  china: [INDIA_HUB, [22, 80], [25, 92], [28, 104], [31.2, 121.5]],
  saudi: [INDIA_HUB, [20, 66], [22, 56], [24.7, 46.7]],
  netherlands: [INDIA_HUB, [18, 65], [14, 50], [12, 43], [30, 32], [35, 20], [42, 10], [48, 5], [52.4, 4.9]],
  singapore: [INDIA_HUB, [13, 78], [8, 85], [4, 96], [1.35, 103.82]],
  uk: [INDIA_HUB, [18, 65], [14, 50], [12, 43], [30, 32], [35, 15], [42, 5], [48, -2], [51.5, -0.12]],
  germany: [INDIA_HUB, [18, 65], [14, 50], [12, 43], [30, 32], [36, 20], [44, 12], [52.5, 13.4]],
  bangladesh: [INDIA_HUB, [22, 82], [23.7, 90.4]],
  australia: [INDIA_HUB, [13, 78], [5, 85], [-5, 95], [-15, 110], [-25, 135], [-33.87, 151.2]],
};

export function WorldMap() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);
  const [feedOpen, setFeedOpen] = useState(true);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredEvents = activeCategory === "all"
    ? liveEvents
    : liveEvents.filter((e) => e.category === activeCategory);

  if (!isMounted) return null;

  const severityIcon = (sev: string) => {
    switch (sev) {
      case "CRITICAL": return "🔴";
      case "HIGH": return "🟠";
      case "MEDIUM": return "🟡";
      case "LOW": return "🟢";
      default: return "⚪";
    }
  };

  return (
    <div className="relative w-full" style={{ borderRadius: 12, overflow: "hidden", background: "rgba(6,14,30,0.95)", height: 540 }}>
      {/* ── TOP BAR (liveuamap-style) ── */}
      <div
        className="absolute top-0 left-0 right-0 z-[500] flex items-center justify-between px-4"
        style={{
          height: 40,
          background: "rgba(8,16,32,0.95)",
          borderBottom: "1px solid rgba(59,130,246,0.15)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#EF4444" }} />
              <div className="live-pulse" style={{ position: "absolute", top: -3, left: -3, width: 13, height: 13, borderRadius: "50%", border: "2px solid #EF4444", opacity: 0 }} />
            </div>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#EF4444", fontWeight: 700, letterSpacing: 1 }}>LIVE</span>
          </div>
          <span style={{ color: "#1E3A8A" }}>|</span>
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#94A3B8", fontWeight: 500 }}>
            India Trade Intelligence
          </span>
        </div>

        {/* Category filter pills */}
        <div className="flex items-center gap-1">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className="px-2 py-0.5 rounded transition-all duration-200"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 9,
                fontWeight: 600,
                color: activeCategory === cat.key ? "#E2E8F0" : "#64748B",
                background: activeCategory === cat.key ? `${cat.color}25` : "transparent",
                border: activeCategory === cat.key ? `1px solid ${cat.color}40` : "1px solid transparent",
                cursor: "pointer",
                letterSpacing: 0.5,
              }}
            >
              {cat.label.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "Space Grotesk", fontSize: 10, color: "#475569" }}>
            {filteredEvents.length} events
          </span>
          <button
            onClick={() => setFeedOpen(!feedOpen)}
            style={{
              fontFamily: "Poppins", fontSize: 9, color: "#60A5FA", background: "rgba(59,130,246,0.1)",
              border: "1px solid rgba(59,130,246,0.2)", borderRadius: 4, padding: "2px 8px", cursor: "pointer", fontWeight: 600,
            }}
          >
            {feedOpen ? "HIDE FEED" : "SHOW FEED"}
          </button>
        </div>
      </div>

      {/* ── MAP AREA ── */}
      <div style={{ position: "absolute", top: 40, left: 0, right: feedOpen ? 320 : 0, bottom: 0, transition: "right 0.3s ease" }}>
        <MapContainer
          center={[20.59, 72]}
          zoom={3}
          style={{ height: "100%", width: "100%", backgroundColor: "transparent" }}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />

          {/* Trade route lines */}
          {tradePartners.map((partner) => {
            const points = tradeRoutePoints[partner.id];
            if (!points) return null;
            const isSurplus = partner.balance.startsWith("+");
            return (
              <Polyline
                key={partner.id}
                positions={points}
                pathOptions={{ color: partner.color, weight: 2, opacity: 0.4, dashArray: isSurplus ? undefined : "6, 5" }}
              >
                <Tooltip sticky direction="auto" className="bg-transparent border-0 shadow-none text-xs">
                  <div style={{ background: "rgba(8,16,32,0.95)", border: `1px solid ${partner.color}50`, borderRadius: 8, padding: "6px 10px", color: "#E2E8F0", fontFamily: "Poppins", fontSize: 11 }}>
                    <span style={{ fontWeight: 600 }}>India → {partner.name}</span>
                    <div style={{ fontFamily: "Space Grotesk", fontSize: 10, color: "#94A3B8", marginTop: 2 }}>
                      Exp: {partner.exports} · Imp: {partner.imports} · Bal: {partner.balance}
                    </div>
                  </div>
                </Tooltip>
              </Polyline>
            );
          })}

          {/* India hub */}
          <CircleMarker center={INDIA_HUB} radius={10} pathOptions={{ color: "#F97316", fillColor: "#F97316", fillOpacity: 1, weight: 3 }}>
            <Tooltip permanent direction="bottom" className="bg-transparent border-0 shadow-none">
              <div style={{ background: "rgba(8,16,32,0.95)", border: "1px solid rgba(249,115,22,0.5)", borderRadius: 6, padding: "3px 8px", color: "#F97316", fontFamily: "Poppins", fontSize: 10, fontWeight: 700, textAlign: "center" }}>
                🇮🇳 INDIA
              </div>
            </Tooltip>
          </CircleMarker>

          {/* Trade partner markers */}
          {tradePartners.map((partner) => {
            const isSurplus = partner.balance.startsWith("+");
            return (
              <CircleMarker key={partner.id} center={[partner.lat, partner.lon]} radius={6} pathOptions={{ color: partner.color, fillColor: partner.color, fillOpacity: 0.7, weight: 2 }}>
                <Popup className="custom-leaflet-popup" closeButton={false}>
                  <div style={{ background: "rgba(8,16,32,0.97)", border: `1px solid ${partner.color}50`, borderRadius: 10, padding: "12px 16px", minWidth: 210, boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="rounded-full" style={{ width: 8, height: 8, background: partner.color }} />
                      <span style={{ fontFamily: "Poppins", fontSize: 14, color: "#E2E8F0", fontWeight: 700 }}>{partner.name}</span>
                      <span className="ml-auto px-1.5 py-0.5 rounded" style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", fontFamily: "Space Grotesk", fontSize: 9, fontWeight: 700 }}>#{partner.rank}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div style={{ background: "rgba(34,197,94,0.08)", borderRadius: 6, padding: "6px 8px" }}>
                        <div style={{ fontFamily: "Roboto", fontSize: 9, color: "#94A3B8" }}>India Exports</div>
                        <div style={{ fontFamily: "Space Grotesk", fontSize: 15, color: "#22C55E", fontWeight: 700 }}>{partner.exports}</div>
                      </div>
                      <div style={{ background: "rgba(239,68,68,0.08)", borderRadius: 6, padding: "6px 8px" }}>
                        <div style={{ fontFamily: "Roboto", fontSize: 9, color: "#94A3B8" }}>India Imports</div>
                        <div style={{ fontFamily: "Space Grotesk", fontSize: 15, color: "#EF4444", fontWeight: 700 }}>{partner.imports}</div>
                      </div>
                    </div>
                    <div className="text-center py-1 rounded" style={{ background: isSurplus ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)", fontFamily: "Space Grotesk", fontSize: 12, fontWeight: 700, color: isSurplus ? "#22C55E" : "#EF4444" }}>
                      Trade Balance: {partner.balance}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}

          {/* Live event markers with pulsing animation */}
          {filteredEvents.map((ev) => {
            const isHighlighted = hoveredEvent === ev.id;
            const baseRadius = ev.severity === "CRITICAL" ? 9 : ev.severity === "HIGH" ? 7 : ev.severity === "MEDIUM" ? 6 : 5;
            return (
              <CircleMarker
                key={`event-${ev.id}`}
                center={[ev.lat, ev.lon]}
                radius={isHighlighted ? baseRadius + 3 : baseRadius}
                pathOptions={{
                  color: ev.color,
                  fillColor: ev.color,
                  fillOpacity: isHighlighted ? 1 : 0.85,
                  weight: isHighlighted ? 3 : 2,
                  className: ev.severity === "CRITICAL" ? "marker-pulse-critical" : ev.severity === "HIGH" ? "marker-pulse-high" : "",
                }}
              >
                <Popup className="custom-leaflet-popup" closeButton={false}>
                  <div style={{ background: "rgba(8,16,32,0.97)", border: `1px solid ${ev.color}40`, borderRadius: 10, padding: "12px 16px", minWidth: 240, maxWidth: 300, boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span style={{ fontSize: 12 }}>{severityIcon(ev.severity)}</span>
                      <span style={{ fontFamily: "Poppins", fontSize: 12, color: "#E2E8F0", fontWeight: 700, lineHeight: 1.3 }}>{ev.title}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-1.5 py-0.5 rounded" style={{ background: `${ev.color}20`, color: ev.color, fontFamily: "Space Grotesk", fontSize: 9, fontWeight: 700 }}>{ev.severity}</span>
                      <span style={{ fontFamily: "Roboto", fontSize: 9, color: "#64748B" }}>{ev.time}</span>
                      <span style={{ fontFamily: "Roboto", fontSize: 9, color: "#475569" }}>via {ev.source}</span>
                    </div>
                    <p style={{ fontFamily: "Roboto", fontSize: 11, color: "#CBD5E1", margin: 0, lineHeight: 1.5 }}>{ev.detail}</p>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Map legend (bottom-left) */}
        <div className="absolute bottom-3 left-3 z-[400] p-2.5 rounded-lg backdrop-blur-md" style={{ background: "rgba(8,16,32,0.85)", border: "1px solid rgba(59,130,246,0.12)" }}>
          <div className="flex flex-col gap-1">
            {[
              { color: "#22C55E", label: "Surplus Route", solid: true },
              { color: "#EF4444", label: "Deficit Route", solid: false },
              { color: "#F97316", label: "India Hub", dot: true },
              { color: "#EF4444", label: "Critical Event", dot: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                {"dot" in item && item.dot ? (
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
                ) : (
                  <div style={{ width: 18, height: 0, borderTop: item.solid ? `2px solid ${item.color}` : `2px dashed ${item.color}`, opacity: 0.7, flexShrink: 0 }} />
                )}
                <span style={{ fontFamily: "Roboto", fontSize: 9, color: "#94A3B8" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coordinates display (bottom-right, liveuamap style) */}
        <div className="absolute bottom-3 right-3 z-[400] px-2 py-1 rounded backdrop-blur-md" style={{ background: "rgba(8,16,32,0.7)", border: "1px solid rgba(59,130,246,0.1)" }}>
          <span style={{ fontFamily: "Space Grotesk", fontSize: 9, color: "#475569" }}>20° 35' N · 78° 57' E · India Focus</span>
        </div>
      </div>

      {/* ── LIVE NEWS FEED SIDEBAR (liveuamap-style) ── */}
      {feedOpen && (
        <div
          ref={feedRef}
          className="absolute top-[40px] right-0 bottom-0 z-[450] overflow-y-auto"
          style={{
            width: 320,
            background: "rgba(8,16,32,0.97)",
            borderLeft: "1px solid rgba(59,130,246,0.12)",
            scrollbarWidth: "thin",
            scrollbarColor: "#1E3A8A transparent",
          }}
        >
          {/* Feed header */}
          <div
            className="sticky top-0 z-10 px-3 py-2 flex items-center justify-between"
            style={{ background: "rgba(8,16,32,0.98)", borderBottom: "1px solid rgba(59,130,246,0.1)", backdropFilter: "blur(8px)" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "Poppins", fontSize: 11, color: "#E2E8F0", fontWeight: 700 }}>News Live</span>
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#EF4444" }} className="live-dot" />
                <span style={{ fontFamily: "Space Grotesk", fontSize: 8, color: "#EF4444", fontWeight: 700 }}>LIVE</span>
              </div>
            </div>
            <span style={{ fontFamily: "Space Grotesk", fontSize: 9, color: "#475569" }}>
              Updated: {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} IST
            </span>
          </div>

          {/* Feed items */}
          {filteredEvents.map((ev, idx) => (
            <div
              key={ev.id}
              className="feed-item"
              onMouseEnter={() => setHoveredEvent(ev.id)}
              onMouseLeave={() => setHoveredEvent(null)}
              style={{
                padding: "10px 12px",
                borderBottom: "1px solid rgba(59,130,246,0.06)",
                cursor: "pointer",
                background: hoveredEvent === ev.id ? "rgba(59,130,246,0.06)" : "transparent",
                transition: "background 0.15s ease",
                borderLeft: `3px solid ${ev.color}`,
              }}
            >
              {/* Timestamp row */}
              <div className="flex items-center gap-2 mb-1.5">
                <span style={{ fontSize: 10 }}>{severityIcon(ev.severity)}</span>
                <span style={{ fontFamily: "Space Grotesk", fontSize: 9, color: "#64748B", fontWeight: 500 }}>{ev.time}</span>
                <span style={{ fontFamily: "Roboto", fontSize: 8, color: "#334155" }}>via {ev.source}</span>
                <span
                  className="ml-auto px-1 py-0.5 rounded"
                  style={{ fontFamily: "Space Grotesk", fontSize: 8, fontWeight: 700, color: ev.color, background: `${ev.color}15`, border: `1px solid ${ev.color}30` }}
                >
                  {ev.severity}
                </span>
              </div>
              {/* Title */}
              <div style={{ fontFamily: "Poppins", fontSize: 11, color: "#E2E8F0", fontWeight: 600, lineHeight: 1.4, marginBottom: 4 }}>
                {ev.title}
              </div>
              {/* Detail preview */}
              <div style={{ fontFamily: "Roboto", fontSize: 10, color: "#64748B", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {ev.detail}
              </div>
              {/* Category pill */}
              <div className="mt-1.5">
                <span
                  className="px-1.5 py-0.5 rounded"
                  style={{
                    fontFamily: "Space Grotesk", fontSize: 8, fontWeight: 600,
                    color: categories.find((c) => c.key === ev.category)?.color || "#94A3B8",
                    background: `${categories.find((c) => c.key === ev.category)?.color || "#94A3B8"}12`,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  {ev.category}
                </span>
              </div>
            </div>
          ))}

          {/* Feed footer */}
          <div className="px-3 py-3 text-center" style={{ borderTop: "1px solid rgba(59,130,246,0.06)" }}>
            <span style={{ fontFamily: "Roboto", fontSize: 10, color: "#334155" }}>
              Powered by GeoTrade AI · 847 global feeds
            </span>
          </div>
        </div>
      )}

      {/* ── ANIMATED STYLES ── */}
      <style>{`
        .leaflet-popup-content-wrapper { background: transparent !important; box-shadow: none !important; padding: 0 !important; }
        .leaflet-popup-tip-container { display: none !important; }
        .leaflet-popup-content { margin: 0 !important; }

        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.7; }
          70% { transform: scale(2.5); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }
        @keyframes liveBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .live-pulse {
          animation: pulseRing 2s ease-out infinite;
        }
        .live-dot {
          animation: liveBlink 1.5s ease-in-out infinite;
        }
        .marker-pulse-critical {
          animation: pulseRing 2s ease-out infinite;
        }
        .marker-pulse-high {
          animation: pulseRing 3s ease-out infinite;
        }
        .feed-item:hover {
          background: rgba(59,130,246,0.06) !important;
        }

        /* Scrollbar styling */
        .overflow-y-auto::-webkit-scrollbar {
          width: 4px;
        }
        .overflow-y-auto::-webkit-scrollbar-track {
          background: transparent;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: rgba(30,58,138,0.5);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}
