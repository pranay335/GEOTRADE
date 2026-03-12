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

      {/* ── Trade arc count badge ────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 54,
          right: 12,
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          gap: 5,
        }}
      >
        <div
          style={{
            background: "rgba(2,12,27,0.8)",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: 6,
            padding: "6px 10px",
            textAlign: "center",
          }}
        >
          <div style={{ color: "#3b82f6", fontSize: 18, fontWeight: 700, lineHeight: 1 }}>
            {tradeArcs.length}
          </div>
          <div style={{ color: "#64748b", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Trade Arcs
          </div>
        </div>
        <div
          style={{
            background: "rgba(2,12,27,0.8)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 6,
            padding: "6px 10px",
            textAlign: "center",
          }}
        >
          <div style={{ color: "#ef4444", fontSize: 18, fontWeight: 700, lineHeight: 1 }}>
            {geoEvents.length}
          </div>
          <div style={{ color: "#64748b", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Events
          </div>
        </div>
      </div>

      {/* ── Inline keyframe styles ───────────────────────────────────── */}
      <style>{`
        @keyframes globeSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes globePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
      `}</style>
    </div>
  );
}
