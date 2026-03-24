import { useEffect, useRef, useState, useCallback } from "react";
import { geoEvents, tradeArcs, riskColors, riskSize, type GeoEvent } from "../../data/geo-events";

// ─── Types ──────────────────────────────────────────────────────────────────
interface GlobeInstance {
  globeImageUrl: (url: string) => GlobeInstance;
  bumpImageUrl: (url: string) => GlobeInstance;
  backgroundImageUrl: (url: string) => GlobeInstance;
  atmosphereColor: (color: string) => GlobeInstance;
  atmosphereAltitude: (alt: number) => GlobeInstance;
  pointsData: (data: unknown[]) => GlobeInstance;
  pointLat: (fn: (d: unknown) => number) => GlobeInstance;
  pointLng: (fn: (d: unknown) => number) => GlobeInstance;
  pointColor: (fn: (d: unknown) => string) => GlobeInstance;
  pointRadius: (fn: (d: unknown) => number) => GlobeInstance;
  pointAltitude: (val: number) => GlobeInstance;
  pointResolution: (val: number) => GlobeInstance;
  onPointClick: (fn: (d: unknown) => void) => GlobeInstance;
  onPointHover: (fn: (d: unknown) => void) => GlobeInstance;
  arcsData: (data: unknown[]) => GlobeInstance;
  arcStartLat: (fn: (d: unknown) => number) => GlobeInstance;
  arcStartLng: (fn: (d: unknown) => number) => GlobeInstance;
  arcEndLat: (fn: (d: unknown) => number) => GlobeInstance;
  arcEndLng: (fn: (d: unknown) => number) => GlobeInstance;
  arcColor: (fn: (d: unknown) => string | string[]) => GlobeInstance;
  arcAltitudeAutoScale: (val: number) => GlobeInstance;
  arcStroke: (fn: (d: unknown) => number) => GlobeInstance;
  arcDashLength: (val: number) => GlobeInstance;
  arcDashGap: (val: number) => GlobeInstance;
  arcDashAnimateTime: (fn: (d: unknown) => number) => GlobeInstance;
  ringsData: (data: unknown[]) => GlobeInstance;
  ringLat: (fn: (d: unknown) => number) => GlobeInstance;
  ringLng: (fn: (d: unknown) => number) => GlobeInstance;
  ringColor: (fn: (d: unknown) => (t: number) => string) => GlobeInstance;
  ringMaxRadius: (fn: (d: unknown) => number) => GlobeInstance;
  ringPropagationSpeed: (fn: (d: unknown) => number) => GlobeInstance;
  ringRepeatPeriod: (fn: (d: unknown) => number) => GlobeInstance;
  labelsData: (data: unknown[]) => GlobeInstance;
  labelLat: (fn: (d: unknown) => number) => GlobeInstance;
  labelLng: (fn: (d: unknown) => number) => GlobeInstance;
  labelText: (fn: (d: unknown) => string) => GlobeInstance;
  labelColor: (fn: (d: unknown) => string) => GlobeInstance;
  labelSize: (fn: (d: unknown) => number) => GlobeInstance;
  labelDotRadius: (fn: (d: unknown) => number) => GlobeInstance;
  labelAltitude: (val: number) => GlobeInstance;
  pointOfView: (pos: { lat: number; lng: number; altitude: number }, ms?: number) => GlobeInstance;
  controls: () => { autoRotate: boolean; autoRotateSpeed: number };
  width: (w: number) => GlobeInstance;
  height: (h: number) => GlobeInstance;
  _destructor: () => void;
}

interface Props {
  onEventClick?: (event: GeoEvent) => void;
  onEventHover?: (event: GeoEvent | null) => void;
}

// ─── Component ──────────────────────────────────────────────────────────────
export default function GeoGlobe({ onEventClick, onEventHover }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeInstance | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<GeoEvent | null>(null);
  const [hoveredEvent, setHoveredEvent] = useState<GeoEvent | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showArcs, setShowArcs] = useState(true);
  const [showRings, setShowRings] = useState(true);
  const [feedOpen, setFeedOpen] = useState(true);
  const [newsModalEvent, setNewsModalEvent] = useState<GeoEvent | null>(null);
  const [hoveredFeedItem, setHoveredFeedItem] = useState<string | null>(null);

  // Stable callback refs
  const onEventClickRef = useRef(onEventClick);
  const onEventHoverRef = useRef(onEventHover);
  useEffect(() => { onEventClickRef.current = onEventClick; }, [onEventClick]);
  useEffect(() => { onEventHoverRef.current = onEventHover; }, [onEventHover]);

  // ── Globe initialization ─────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return;

    let destroyed = false;
    let globeInstance: GlobeInstance | null = null;

    async function initGlobe() {
      try {
        const GlobeGL = (await import("globe.gl")).default as new (el: HTMLElement) => GlobeInstance;
        if (destroyed || !containerRef.current) return;

        const el = containerRef.current;
        const width = el.clientWidth || 800;
        const height = el.clientHeight || 600;

        globeInstance = new GlobeGL(el);
        globeRef.current = globeInstance;

        // ── Textures / appearance
        globeInstance
          .width(width)
          .height(height)
          .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg")
          .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
          .backgroundImageUrl("https://unpkg.com/three-globe/example/img/night-sky.png")
          .atmosphereColor("rgba(100,160,255,0.4)")
          .atmosphereAltitude(0.18);

        // ── Points (events)
        globeInstance
          .pointsData(geoEvents)
          .pointLat((d) => (d as GeoEvent).coordinates[0])
          .pointLng((d) => (d as GeoEvent).coordinates[1])
          .pointColor((d) => riskColors[(d as GeoEvent).risk_level])
          .pointRadius((d) => riskSize[(d as GeoEvent).risk_level])
          .pointAltitude(0.01)
          .pointResolution(24)
          .onPointClick((d) => {
            const ev = d as GeoEvent;
            setSelectedEvent(ev);
            onEventClickRef.current?.(ev);
          })
          .onPointHover((d) => {
            const ev = d as GeoEvent | null;
            setHoveredEvent(ev);
            onEventHoverRef.current?.(ev);
          });

        // ── Arcs (trade routes)
        globeInstance
          .arcsData(tradeArcs)
          .arcStartLat((d: unknown) => (d as typeof tradeArcs[0]).startLat)
          .arcStartLng((d: unknown) => (d as typeof tradeArcs[0]).startLng)
          .arcEndLat((d: unknown) => (d as typeof tradeArcs[0]).endLat)
          .arcEndLng((d: unknown) => (d as typeof tradeArcs[0]).endLng)
          .arcColor((d: unknown) => {
            const color = (d as typeof tradeArcs[0]).color;
            return [color + "22", color + "cc", color + "22"];
          })
          .arcAltitudeAutoScale(0.45)
          .arcStroke(() => 0.4)
          .arcDashLength(0.4)
          .arcDashGap(0.2)
          .arcDashAnimateTime(() => 2400);

        // ── Rings (pulse around critical/high events)
        const ringEvents = geoEvents.filter(
          (e) => e.risk_level === "critical" || e.risk_level === "high"
        );
        globeInstance
          .ringsData(ringEvents)
          .ringLat((d) => (d as GeoEvent).coordinates[0])
          .ringLng((d) => (d as GeoEvent).coordinates[1])
          .ringColor((d) => {
            const color = riskColors[(d as GeoEvent).risk_level];
            return (t: number) => `${color}${Math.round((1 - t) * 200).toString(16).padStart(2, "0")}`;
          })
          .ringMaxRadius((d) => ((d as GeoEvent).risk_level === "critical" ? 4.5 : 3.2))
          .ringPropagationSpeed((d) => ((d as GeoEvent).risk_level === "critical" ? 2.5 : 1.6))
          .ringRepeatPeriod((d) => ((d as GeoEvent).risk_level === "critical" ? 900 : 1400));

        // ── Labels (critical events only)
        const labelEvents = geoEvents.filter((e) => e.risk_level === "critical");
        globeInstance
          .labelsData(labelEvents)
          .labelLat((d) => (d as GeoEvent).coordinates[0])
          .labelLng((d) => (d as GeoEvent).coordinates[1])
          .labelText((d) => `⚠ ${(d as GeoEvent).country}`)
          .labelColor(() => "#ef4444")
          .labelSize(() => 1.4)
          .labelDotRadius(() => 0.4)
          .labelAltitude(0.02);

        // ── Camera: Indian Ocean centred view
        globeInstance.pointOfView({ lat: 20, lng: 68, altitude: 2.4 }, 1200);

        // ── Auto-rotate
        const ctrl = globeInstance.controls();
        ctrl.autoRotate = true;
        ctrl.autoRotateSpeed = 0.35;

        setLoading(false);
      } catch (err) {
        console.error("GeoGlobe init failed:", err);
        setLoading(false);
      }
    }

    initGlobe();

    return () => {
      destroyed = true;
      if (globeInstance) {
        try { globeInstance._destructor(); } catch { /* ignore */ }
      }
      globeRef.current = null;
    };
  }, []); // run once

  // ── Responsive resize ─────────────────────────────────────────────────────
  useEffect(() => {
    function handleResize() {
      if (!containerRef.current || !globeRef.current) return;
      globeRef.current
        .width(containerRef.current.clientWidth)
        .height(containerRef.current.clientHeight);
    }
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // ── Toggle auto-rotate ────────────────────────────────────────────────────
  const handleToggleRotate = useCallback(() => {
    setAutoRotate((prev) => {
      const next = !prev;
      if (globeRef.current) {
        const ctrl = globeRef.current.controls();
        ctrl.autoRotate = next;
      }
      return next;
    });
  }, []);

  // ── Toggle arcs ───────────────────────────────────────────────────────────
  const handleToggleArcs = useCallback(() => {
    setShowArcs((prev) => {
      const next = !prev;
      if (globeRef.current) {
        globeRef.current.arcsData(next ? tradeArcs : []);
      }
      return next;
    });
  }, []);

  // ── Toggle rings ──────────────────────────────────────────────────────────
  const handleToggleRings = useCallback(() => {
    setShowRings((prev) => {
      const next = !prev;
      if (globeRef.current) {
        const ringEvents = next
          ? geoEvents.filter((e) => e.risk_level === "critical" || e.risk_level === "high")
          : [];
        globeRef.current.ringsData(ringEvents);
      }
      return next;
    });
  }, []);

  // ── Re-centre camera ──────────────────────────────────────────────────────
  const handleRecentre = useCallback(() => {
    globeRef.current?.pointOfView({ lat: 20, lng: 68, altitude: 2.4 }, 800);
  }, []);

  // ── Risk level counts ─────────────────────────────────────────────────────
  const counts = {
    critical: geoEvents.filter((e) => e.risk_level === "critical").length,
    high: geoEvents.filter((e) => e.risk_level === "high").length,
    moderate: geoEvents.filter((e) => e.risk_level === "moderate").length,
    stable: geoEvents.filter((e) => e.risk_level === "stable").length,
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 620,
        borderRadius: 16,
        overflow: "hidden",
        background: "linear-gradient(180deg, #020c1b 0%, #0a1628 60%, #0d1f3c 100%)",
        border: "1px solid rgba(59,130,246,0.18)",
        boxShadow: "0 0 60px rgba(59,130,246,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      {/* ── Top Bar ─────────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          background: "rgba(2,12,27,0.82)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(59,130,246,0.15)",
        }}
      >
        {/* Title + live badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 8px #22c55e",
              animation: "globePulse 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              color: "#f1f5f9",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "Poppins, sans-serif",
              letterSpacing: "0.04em",
            }}
          >
            GEOTRADE 3D INTELLIGENCE GLOBE
          </span>
          <span
            style={{
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.4)",
              color: "#ef4444",
              fontSize: 10,
              fontWeight: 700,
              padding: "2px 7px",
              borderRadius: 4,
              letterSpacing: "0.08em",
            }}
          >
            LIVE
          </span>
        </div>

        {/* Risk legend */}
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          {(
            [
              ["critical", "#EF4444"],
              ["high", "#F97316"],
              ["moderate", "#EAB308"],
              ["stable", "#22C55E"],
            ] as [keyof typeof counts, string][]
          ).map(([lvl, color]) => (
            <div key={lvl} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 6px ${color}`,
                }}
              />
              <span
                style={{
                  color: color,
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: "capitalize",
                }}
              >
                {counts[lvl]} {lvl}
              </span>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { label: "Rotate", active: autoRotate, onClick: handleToggleRotate },
            { label: "Trade Arcs", active: showArcs, onClick: handleToggleArcs },
            { label: "Pulse Rings", active: showRings, onClick: handleToggleRings },
          ].map(({ label, active, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              style={{
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                borderRadius: 5,
                border: `1px solid ${active ? "rgba(59,130,246,0.5)" : "rgba(255,255,255,0.12)"}`,
                background: active ? "rgba(59,130,246,0.18)" : "rgba(255,255,255,0.04)",
                color: active ? "#93c5fd" : "#64748b",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setFeedOpen((p) => !p)}
            style={{
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 600,
              borderRadius: 5,
              border: `1px solid ${feedOpen ? "rgba(250,204,21,0.5)" : "rgba(255,255,255,0.12)"}`,
              background: feedOpen ? "rgba(250,204,21,0.12)" : "rgba(255,255,255,0.04)",
              color: feedOpen ? "#fde047" : "#64748b",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            📰 Feed
          </button>
          <button
            onClick={handleRecentre}
            style={{
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 600,
              borderRadius: 5,
              border: "1px solid rgba(34,197,94,0.4)",
              background: "rgba(34,197,94,0.1)",
              color: "#4ade80",
              cursor: "pointer",
            }}
          >
            ⊕ India
          </button>
        </div>
      </div>

      {/* ── Globe canvas container ───────────────────────────────────── */}
      <div
        ref={containerRef}
        style={{ width: "100%", height: "100%", cursor: "grab" }}
      />

      {/* ── Loading overlay ──────────────────────────────────────────── */}
      {loading && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(2,12,27,0.92)",
            zIndex: 30,
            gap: 16,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              border: "3px solid rgba(59,130,246,0.2)",
              borderTopColor: "#3b82f6",
              animation: "globeSpin 0.9s linear infinite",
            }}
          />
          <span
            style={{
              color: "#93c5fd",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            LOADING 3D GLOBE…
          </span>
          <span style={{ color: "#475569", fontSize: 11 }}>
            Initialising WebGL renderer
          </span>
        </div>
      )}

      {/* ── Hover tooltip ────────────────────────────────────────────── */}
      {hoveredEvent && (
        <div
          style={{
            position: "absolute",
            bottom: selectedEvent ? 220 : 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 25,
            background: "rgba(2,12,27,0.92)",
            backdropFilter: "blur(12px)",
            border: `1px solid ${riskColors[hoveredEvent.risk_level]}55`,
            borderRadius: 8,
            padding: "8px 14px",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              color: riskColors[hoveredEvent.risk_level],
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              marginRight: 6,
            }}
          >
            {hoveredEvent.risk_level}
          </span>
          <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>
            {hoveredEvent.title}
          </span>
          <span style={{ color: "#64748b", fontSize: 11, marginLeft: 8 }}>
            {hoveredEvent.country}
          </span>
        </div>
      )}

      {/* ── Selected event detail panel ──────────────────────────────── */}
      {selectedEvent && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 25,
            background: "rgba(2,12,27,0.95)",
            backdropFilter: "blur(16px)",
            borderTop: `1px solid ${riskColors[selectedEvent.risk_level]}44`,
            padding: "14px 20px",
            maxHeight: 200,
            overflowY: "auto",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  background: riskColors[selectedEvent.risk_level] + "22",
                  border: `1px solid ${riskColors[selectedEvent.risk_level]}66`,
                  color: riskColors[selectedEvent.risk_level],
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 4,
                  textTransform: "uppercase",
                }}
              >
                {selectedEvent.risk_level}
              </span>
              <span
                style={{
                  color: "#f1f5f9",
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                {selectedEvent.title}
              </span>
              <span style={{ color: "#64748b", fontSize: 12 }}>
                {selectedEvent.country}
              </span>
            </div>
            <button
              onClick={() => setSelectedEvent(null)}
              style={{
                background: "none",
                border: "none",
                color: "#64748b",
                fontSize: 18,
                cursor: "pointer",
                lineHeight: 1,
                padding: "0 4px",
              }}
            >
              ×
            </button>
          </div>

          {/* Content grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {/* AI analysis */}
            <div>
              <div
                style={{
                  color: "#3b82f6",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                AI Analysis
              </div>
              <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.6, margin: 0 }}>
                {selectedEvent.ai_analysis}
              </p>
            </div>

            {/* India impact */}
            <div>
              <div
                style={{
                  color: "#f59e0b",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                India Trade Impact
              </div>
              <ul style={{ margin: 0, paddingLeft: 14 }}>
                {selectedEvent.impact_on_india.slice(0, 2).map((imp, i) => (
                  <li
                    key={i}
                    style={{ color: "#cbd5e1", fontSize: 11, lineHeight: 1.6, marginBottom: 2 }}
                  >
                    {imp}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sector chips */}
          <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
            {selectedEvent.sector_impact.map((s) => (
              <span
                key={s}
                style={{
                  background: "rgba(59,130,246,0.1)",
                  border: "1px solid rgba(59,130,246,0.25)",
                  color: "#93c5fd",
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 4,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Live News Sidebar ────────────────────────────────────── */}
      {feedOpen && (
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 0,
            bottom: 0,
            width: 296,
            zIndex: 22,
            display: "flex",
            flexDirection: "column",
            background: "rgba(2,10,24,0.94)",
            backdropFilter: "blur(16px)",
            borderLeft: "1px solid rgba(59,130,246,0.18)",
            animation: "feedSlideIn 0.25s ease-out",
          }}
        >
          {/* Sidebar header */}
          <div
            style={{
              padding: "10px 14px",
              borderBottom: "1px solid rgba(59,130,246,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 6px #22c55e",
                  animation: "globePulse 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  color: "#60a5fa",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.09em",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                Intelligence Feed
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  background: "rgba(239,68,68,0.12)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  color: "#ef4444",
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "1px 6px",
                  borderRadius: 3,
                }}
              >
                {geoEvents.length} EVENTS
              </span>
            </div>
          </div>

          {/* Scrollable feed */}
          <div style={{ overflowY: "auto", flex: 1, padding: "4px 0" }} className="geoglobe-feed">
            {[...geoEvents]
              .sort((a, b) => {
                const o: Record<string, number> = { critical: 0, high: 1, moderate: 2, stable: 3 };
                return o[a.risk_level] - o[b.risk_level];
              })
              .map((ev, idx) => {
                const times = [2, 5, 8, 11, 16, 23, 29, 37, 44, 58, 72, 91];
                const t = times[idx % times.length];
                const timeStr = t < 60 ? `${t}m ago` : `${Math.floor(t / 60)}h ${t % 60}m ago`;
                const isHovered = hoveredFeedItem === ev.event_id;
                const isSelected = selectedEvent?.event_id === ev.event_id;
                return (
                  <div
                    key={ev.event_id}
                    onClick={() => setNewsModalEvent(ev)}
                    onMouseEnter={() => setHoveredFeedItem(ev.event_id)}
                    onMouseLeave={() => setHoveredFeedItem(null)}
                    style={{
                      padding: "9px 12px 9px 14px",
                      borderLeft: `3px solid ${riskColors[ev.risk_level]}`,
                      marginBottom: 1,
                      cursor: "pointer",
                      background: isSelected
                        ? `${riskColors[ev.risk_level]}18`
                        : isHovered
                        ? "rgba(59,130,246,0.07)"
                        : "transparent",
                      borderBottom: "1px solid rgba(59,130,246,0.07)",
                      transition: "background 0.15s",
                    }}
                  >
                    {/* Row 1: badge + time */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 3 }}>
                      <span
                        style={{
                          background: riskColors[ev.risk_level] + "22",
                          border: `1px solid ${riskColors[ev.risk_level]}55`,
                          color: riskColors[ev.risk_level],
                          fontSize: 9,
                          fontWeight: 700,
                          padding: "1px 5px",
                          borderRadius: 3,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {ev.risk_level}
                      </span>
                      <span style={{ color: "#334155", fontSize: 9, fontFamily: "Space Grotesk, sans-serif" }}>
                        {timeStr}
                      </span>
                    </div>
                    {/* Row 2: title */}
                    <div
                      style={{
                        color: isHovered ? "#f1f5f9" : "#cbd5e1",
                        fontSize: 11,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        marginBottom: 2,
                        fontFamily: "Poppins, sans-serif",
                        transition: "color 0.15s",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical" as const,
                      }}
                    >
                      {ev.title}
                    </div>
                    {/* Row 3: country + snippet */}
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ color: "#3b82f6", fontSize: 9, fontWeight: 600 }}>📍 {ev.country}</span>
                    </div>
                    <div
                      style={{
                        color: "#475569",
                        fontSize: 10,
                        lineHeight: 1.4,
                        marginTop: 3,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical" as const,
                      }}
                    >
                      {ev.description}
                    </div>
                    {/* Sector chips (1-2 max) */}
                    <div style={{ display: "flex", gap: 4, marginTop: 5, flexWrap: "wrap" }}>
                      {ev.sector_impact.slice(0, 2).map((s) => (
                        <span
                          key={s}
                          style={{
                            background: "rgba(30,58,138,0.25)",
                            border: "1px solid rgba(59,130,246,0.15)",
                            color: "#4c6ef5",
                            fontSize: 9,
                            padding: "1px 5px",
                            borderRadius: 3,
                          }}
                        >
                          {s}
                        </span>
                      ))}
                      {ev.sector_impact.length > 2 && (
                        <span style={{ color: "#334155", fontSize: 9 }}>+{ev.sector_impact.length - 2}</span>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Sidebar footer */}
          <div
            style={{
              padding: "8px 12px",
              borderTop: "1px solid rgba(59,130,246,0.1)",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              {(["critical", "high", "moderate", "stable"] as const).map((lvl) => (
                <div key={lvl} style={{ textAlign: "center" }}>
                  <div style={{ color: riskColors[lvl], fontSize: 13, fontWeight: 700, lineHeight: 1 }}>
                    {geoEvents.filter((e) => e.risk_level === lvl).length}
                  </div>
                  <div style={{ color: "#334155", fontSize: 8, textTransform: "uppercase", marginTop: 1 }}>
                    {lvl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── News Detail Modal ────────────────────────────────────────── */}
      {newsModalEvent && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setNewsModalEvent(null); }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 40,
            background: "rgba(2,10,24,0.75)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: feedOpen ? "flex-start" : "center",
            padding: feedOpen ? "60px 310px 20px 20px" : "60px 20px 20px 20px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 680,
              background: "rgba(5,15,35,0.98)",
              backdropFilter: "blur(20px)",
              border: `1px solid ${riskColors[newsModalEvent.risk_level]}44`,
              borderRadius: 14,
              overflow: "hidden",
              animation: "modalFadeIn 0.2s ease-out",
              boxShadow: `0 0 60px ${riskColors[newsModalEvent.risk_level]}22, 0 24px 60px rgba(0,0,0,0.6)`,
            }}
          >
            {/* Modal header */}
            <div
              style={{
                padding: "16px 20px",
                background: `linear-gradient(135deg, ${riskColors[newsModalEvent.risk_level]}18 0%, rgba(5,15,35,0) 100%)`,
                borderBottom: `1px solid ${riskColors[newsModalEvent.risk_level]}30`,
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span
                    style={{
                      background: riskColors[newsModalEvent.risk_level] + "22",
                      border: `1px solid ${riskColors[newsModalEvent.risk_level]}66`,
                      color: riskColors[newsModalEvent.risk_level],
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 4,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {newsModalEvent.risk_level}
                  </span>
                  <span style={{ color: "#334155", fontSize: 10, fontFamily: "Space Grotesk, sans-serif" }}>
                    {newsModalEvent.event_id}
                  </span>
                </div>
                <h3
                  style={{
                    color: "#f1f5f9",
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: "Poppins, sans-serif",
                    margin: "0 0 4px 0",
                    lineHeight: 1.3,
                  }}
                >
                  {newsModalEvent.title}
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "#3b82f6", fontSize: 11 }}>📍</span>
                  <span style={{ color: "#64748b", fontSize: 11 }}>{newsModalEvent.country}</span>
                </div>
              </div>
              <button
                onClick={() => setNewsModalEvent(null)}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#64748b",
                  fontSize: 18,
                  lineHeight: 1,
                  cursor: "pointer",
                  borderRadius: 6,
                  padding: "2px 8px",
                  flexShrink: 0,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#f1f5f9"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#64748b"; }}
              >
                ×
              </button>
            </div>

            {/* Modal body */}
            <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14, maxHeight: 420, overflowY: "auto" }}>
              {/* Description */}
              <div>
                <div style={{ color: "#475569", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                  Overview
                </div>
                <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.7, margin: 0 }}>
                  {newsModalEvent.description}
                </p>
              </div>

              {/* AI Analysis + India Impact side by side */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div
                  style={{
                    background: "rgba(59,130,246,0.06)",
                    border: "1px solid rgba(59,130,246,0.15)",
                    borderRadius: 8,
                    padding: "12px 14px",
                  }}
                >
                  <div
                    style={{
                      color: "#3b82f6",
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    🤖 AI Analysis
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: 11, lineHeight: 1.65, margin: 0 }}>
                    {newsModalEvent.ai_analysis}
                  </p>
                </div>

                <div
                  style={{
                    background: "rgba(245,158,11,0.06)",
                    border: "1px solid rgba(245,158,11,0.15)",
                    borderRadius: 8,
                    padding: "12px 14px",
                  }}
                >
                  <div
                    style={{
                      color: "#f59e0b",
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    🇮🇳 India Trade Impact
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 14 }}>
                    {newsModalEvent.impact_on_india.map((imp, i) => (
                      <li
                        key={i}
                        style={{ color: "#cbd5e1", fontSize: 11, lineHeight: 1.6, marginBottom: 4 }}
                      >
                        {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sectors */}
              <div>
                <div style={{ color: "#475569", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                  Affected Sectors
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {newsModalEvent.sector_impact.map((s) => (
                    <span
                      key={s}
                      style={{
                        background: "rgba(59,130,246,0.1)",
                        border: "1px solid rgba(59,130,246,0.25)",
                        color: "#93c5fd",
                        fontSize: 11,
                        padding: "3px 10px",
                        borderRadius: 5,
                        fontWeight: 500,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* View on globe CTA */}
              <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4 }}>
                <button
                  onClick={() => {
                    setSelectedEvent(newsModalEvent);
                    globeRef.current?.pointOfView(
                      { lat: newsModalEvent.coordinates[0], lng: newsModalEvent.coordinates[1], altitude: 1.8 },
                      900
                    );
                    setNewsModalEvent(null);
                  }}
                  style={{
                    padding: "7px 18px",
                    borderRadius: 7,
                    border: `1px solid ${riskColors[newsModalEvent.risk_level]}55`,
                    background: riskColors[newsModalEvent.risk_level] + "18",
                    color: riskColors[newsModalEvent.risk_level],
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    transition: "all 0.2s",
                  }}
                >
                  🌐 Fly To on Globe →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Inline keyframe styles ───────────────────────────────────── */}
      <style>{`
        @keyframes globeSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes globePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
        @keyframes feedSlideIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
        .geoglobe-feed::-webkit-scrollbar { width: 4px; }
        .geoglobe-feed::-webkit-scrollbar-track { background: transparent; }
        .geoglobe-feed::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.25); border-radius: 4px; }
        .geoglobe-feed::-webkit-scrollbar-thumb:hover { background: rgba(59,130,246,0.45); }
      `}</style>
    </div>
  );
}
