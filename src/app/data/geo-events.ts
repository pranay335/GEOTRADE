export type RiskLevel = "critical" | "high" | "moderate" | "stable";

export interface GeoEvent {
  event_id: string;
  title: string;
  country: string;
  coordinates: [number, number]; // [lat, lng]
  risk_level: RiskLevel;
  sector_impact: string[];
  ai_analysis: string;
  description: string;
  impact_on_india: string[];
}

export interface TradeArc {
  id: string;
  label: string;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string;
  tradeValue: string;
}

// ── 12 Geopolitical Events ───────────────────────────────────────────────────
export const geoEvents: GeoEvent[] = [
  {
    event_id: "EVT-001",
    title: "Strait of Hormuz Oil Blockade Risk",
    country: "Iran / Oman",
    coordinates: [26.5, 56.3],
    risk_level: "critical",
    sector_impact: ["Energy", "Petroleum", "Chemicals"],
    ai_analysis: "Iran's naval exercises and seizure threats create 60% probability of temporary closure within 6 months. India's oil import bill could surge by $18B annually.",
    description: "Heightened Iranian military activity near the Strait threatens 21M barrels/day chokepoint. Iran has repeatedly threatened to close the strait in response to Western sanctions.",
    impact_on_india: [
      "60% of India's crude oil imports transit this route",
      "IOCL, HPCL, BPCL face supply chain disruptions",
      "Potential fuel price spike of ₹8-12/litre",
      "Petrochemical sector input cost surge"
    ]
  },
  {
    event_id: "EVT-002",
    title: "Ukraine-Russia War: Wheat & Fertilizer Crisis",
    country: "Ukraine",
    coordinates: [48.5, 31.2],
    risk_level: "high",
    sector_impact: ["Agriculture", "Fertilizers", "Food Security"],
    ai_analysis: "Prolonged conflict reduces Black Sea grain exports by 35M tonnes/year. India faces rising urea and DAP import costs with Russian supplier restrictions.",
    description: "Ongoing conflict disrupts Black Sea grain corridor. Russia controls 15% of global wheat exports; Ukraine 10% of global corn. Both countries supply potash and ammonia fertilizers globally.",
    impact_on_india: [
      "India imports 25% of its fertilizers from Russia/Ukraine region",
      "Urea prices elevated by 40% above pre-war levels",
      "Wheat import alternatives from Australia/Canada at 15% premium",
      "Farm sector inflation risk for Rabi crop cycle"
    ]
  },
  {
    event_id: "EVT-003",
    title: "Taiwan Strait Military Escalation",
    country: "Taiwan",
    coordinates: [24.5, 120.8],
    risk_level: "critical",
    sector_impact: ["Semiconductors", "Electronics", "Defense"],
    ai_analysis: "PLA military exercises simulate blockade. Taiwan produces 92% of world's most advanced chips (TSMC ≤5nm). A blockade would halt global electronics production within 3 months.",
    description: "China's PLA conducts live-fire exercises around Taiwan. Taiwan Semiconductor Manufacturing Company (TSMC) controls critical node production for Apple, NVIDIA, AMD, Qualcomm.",
    impact_on_india: [
      "India's $180B electronics imports would face critical shortages",
      "PLI-linked smartphone manufacturers face component supply gaps",
      "Defense modernization dependent on TSMC chips halted",
      "Semiconductor self-sufficiency goal gains urgency"
    ]
  },
  {
    event_id: "EVT-004",
    title: "Red Sea / Bab-el-Mandeb Houthi Attacks",
    country: "Yemen",
    coordinates: [12.8, 43.3],
    risk_level: "critical",
    sector_impact: ["Shipping", "Trade", "Container Logistics"],
    ai_analysis: "Houthi drone and missile attacks force 80% of Asia-Europe container traffic onto Cape of Good Hope route, adding 14 days and $1,500/TEU surcharges.",
    description: "Iran-backed Houthi forces in Yemen attacking commercial vessels in the Red Sea. Over 100 vessels attacked since 2025. Major shipping lines — Maersk, MSC, CMA CGM — have diverted from Suez Canal.",
    impact_on_india: [
      "65% of India's westbound exports affected — EU, US, UK trade",
      "Indian exporters absorbing $2.8B in excess freight costs annually",
      "Gems, textiles, pharma exports facing delivery delays of 12-18 days",
      "JNPT capacity congestion worsening due to vessel schedule disruption"
    ]
  },
  {
    event_id: "EVT-005",
    title: "South China Sea Territorial Dispute",
    country: "South China Sea",
    coordinates: [12.0, 114.0],
    risk_level: "high",
    sector_impact: ["Electronics", "Shipping", "Regional Trade"],
    ai_analysis: "China's island fortifications and maritime enforcement actions threaten $5T in annual shipping. Philippines, Vietnam face direct harassment; India's East Asia trade routes at risk.",
    description: "China's coast guard and militia vessels routinely block Philippines supply lines to Second Thomas Shoal. Nine-dash line claims rejected by international tribunals ignored by Beijing.",
    impact_on_india: [
      "India's East Asia trade — $180B — routes through this corridor",
      "Chinese disruptions invite QUAD military positioning costs",
      "India's Act East trade diversification strategy under pressure",
      "Insurance premiums for India-ASEAN shipping up 15%"
    ]
  },
  {
    event_id: "EVT-006",
    title: "US Tariffs & Trade Policy Shifts on India",
    country: "United States",
    coordinates: [38.9, -77.0],
    risk_level: "high",
    sector_impact: ["IT Services", "Pharmaceuticals", "Textiles"],
    ai_analysis: "Potential 10-25% tariff escalation on Indian goods under reciprocal trade policy. India's $87B in US exports — especially pharma generics and IT — face renegotiation pressure.",
    description: "US administration pushing for reciprocal tariffs matching India's average 15% tariff wall. GSP benefits for $6.3B in Indian exports under review. Pharma price controls on generics threatened.",
    impact_on_india: [
      "US is India's largest export partner at $87.8B",
      "IT sector (largest forex earner) may face H-1B restrictions",
      "Generic pharma exports ($8B) threatened by FDA enforcement surge",
      "Textile exporters face 10-15% margin erosion from tariffs"
    ]
  },
  {
    event_id: "EVT-007",
    title: "Pakistan Border Tensions: Trade Halt",
    country: "Pakistan",
    coordinates: [30.3, 69.3],
    risk_level: "high",
    sector_impact: ["Regional Trade", "Agriculture", "Textiles"],
    ai_analysis: "Complete bilateral trade suspension since 2019 Pulwama aftermath. Informal trade via UAE estimated at $3-5B. Normalization could add $10-15B to bilateral trade.",
    description: "India-Pakistan bilateral formal trade remains suspended. Cross-LoC trade halted. Pakistan's economic crisis deepening with IMF bailout dependency. Water sharing Indus Treaty dispute escalating.",
    impact_on_india: [
      "India loses $2B in potential annual export revenues to Pakistan",
      "Punjab agricultural markets lose proximity export advantage",
      "Regional SAARC integration agenda paralyzed",
      "Defense expenditure elevated at ₹5.94 lakh crore/year"
    ]
  },
  {
    event_id: "EVT-008",
    title: "China Economic Slowdown & Export Dumping",
    country: "China",
    coordinates: [35.9, 104.2],
    risk_level: "high",
    sector_impact: ["Steel", "Solar", "Chemicals", "Manufacturing"],
    ai_analysis: "China's property sector crisis forces export dumping of steel, solar panels, EVs at below-cost pricing. India faces deindustrialization risk in key PLI sectors.",
    description: "China's GDP growth slowed to 4.6%. Massive overcapacity in steel (1.1B tonnes), solar (700GW), EVs forces exports at predatory prices. WTO cases multiplying globally.",
    impact_on_india: [
      "China trade deficit hit record $85B — largest with any country",
      "Indian steel industry facing 35% market share erosion",
      "Solar panel dumping undermines India's domestic manufacturing PLI",
      "MSME sector facing 40% price disadvantage against Chinese goods"
    ]
  },
  {
    event_id: "EVT-009",
    title: "European Energy Crisis & Demand Shift",
    country: "Germany",
    coordinates: [51.2, 10.5],
    risk_level: "moderate",
    sector_impact: ["Engineering", "Chemicals", "Trade"],
    ai_analysis: "EU energy transition creates $800B procurement opportunity. India's renewable energy equipment, engineering goods, and IT services positioned for market share gains.",
    description: "Germany's industrial output down 8% YoY as energy costs remain 3x pre-2022 levels. EU accelerating renewable energy procurement and supply chain diversification away from China.",
    impact_on_india: [
      "India-EU FTA could unlock $30B in additional exports",
      "Pharma, engineering goods, IT positioned for EU market capture",
      "EU Carbon Border Adjustment impacts Indian steel/aluminum ($3.8B)",
      "German engineering partnership opportunities in EV, hydrogen sectors"
    ]
  },
  {
    event_id: "EVT-010",
    title: "Colombo Port Transshipment Congestion",
    country: "Sri Lanka",
    coordinates: [6.9, 79.9],
    risk_level: "moderate",
    sector_impact: ["Shipping", "Container Trade", "Logistics"],
    ai_analysis: "30% of India's container cargo transships via Colombo. Congestion causing 3-5 day systematic delays, pushing freight costs up $180-250/TEU for Indian exporters.",
    description: "Sri Lanka's economic recovery straining Colombo port capacity. Vessel bunching from Red Sea rerouting multiplying congestion. Vizhinjam deep-water port under development as India's alternative.",
    impact_on_india: [
      "India's transshipment dependency on foreign ports a strategic vulnerability",
      "Vizhinjam port development fast-tracked to capture transshipment traffic",
      "Indian exporters to Europe facing 3-5 day systematic delays",
      "Container shipping costs elevated $400-600/TEU above normal"
    ]
  },
  {
    event_id: "EVT-011",
    title: "UAE-India CEPA & Economic Corridor",
    country: "UAE",
    coordinates: [24.5, 54.4],
    risk_level: "stable",
    sector_impact: ["Trade", "Finance", "Logistics"],
    ai_analysis: "India-UAE CEPA and I2U2 economic corridor creating structural trade growth. UAE trade crossing $100B milestone. Indian diaspora remittances of $20B annually stable.",
    description: "Comprehensive Economic Partnership Agreement signed 2022 delivering results. UAE becoming gateway for India-Middle East trade. India-Middle East-Europe Corridor (IMEC) alternative to China's BRI.",
    impact_on_india: [
      "UAE trade exceeded $100B milestone — 2nd largest partner",
      "IMEC corridor offers India strategic connectivity bypassing Pakistan",
      "Indian pharma, food, fintech gaining UAE market access",
      "Dubai financial centre channeling FDI into India"
    ]
  },
  {
    event_id: "EVT-012",
    title: "Russia-India Trade Under Sanctions",
    country: "Russia",
    coordinates: [61.5, 60.7],
    risk_level: "moderate",
    sector_impact: ["Energy", "Defense", "Fertilizers"],
    ai_analysis: "Weaponized dollar creates payment settlement complexity. India pioneering INR-RUB trade settlement. Russia now India's top oil supplier at 35% of imports despite Western pressure.",
    description: "Western sanctions on Russia force India to navigate secondary sanction risks. India buying discounted Russian crude ($8-15/barrel below Brent) but facing SWIFT payment complications. Defense spare parts supply critical.",
    impact_on_india: [
      "Russia supplies 35% of India's crude oil at discounted rates",
      "Saves India $12-18B annually in oil import costs",
      "SWIFT alternatives through SFMS and Rupee-Rouble trade developing",
      "S-400 defense system operational but spare parts supply at risk"
    ]
  },
];

// ── 8 India Trade Arcs ───────────────────────────────────────────────────────
const INDIA_LAT = 20.59;
const INDIA_LNG = 78.96;

export const tradeArcs: TradeArc[] = [
  {
    id: "arc-hormuz-oil",
    label: "Hormuz Crude Oil → India",
    startLat: 26.5,
    startLng: 56.3,
    endLat: INDIA_LAT,
    endLng: INDIA_LNG,
    color: "#EF4444",
    tradeValue: "$42B/yr (Energy)",
  },
  {
    id: "arc-china-electronics",
    label: "China Electronics → India",
    startLat: 31.2,
    startLng: 121.5,
    endLat: INDIA_LAT,
    endLng: INDIA_LNG,
    color: "#F97316",
    tradeValue: "$101B/yr (Electronics & Mfg)",
  },
  {
    id: "arc-redsea-shipping",
    label: "Red Sea → India Trade Corridor",
    startLat: 14.0,
    startLng: 42.5,
    endLat: INDIA_LAT,
    endLng: INDIA_LNG,
    color: "#EAB308",
    tradeValue: "$180B/yr (EU/US/UK)",
  },
  {
    id: "arc-usa-it",
    label: "India IT Exports → United States",
    startLat: INDIA_LAT,
    startLng: INDIA_LNG,
    endLat: 37.1,
    endLng: -95.7,
    color: "#3B82F6",
    tradeValue: "$87.8B/yr (IT & Goods)",
  },
  {
    id: "arc-eu-trade",
    label: "India → Netherlands/EU",
    startLat: INDIA_LAT,
    startLng: INDIA_LNG,
    endLat: 52.4,
    endLng: 4.9,
    color: "#8B5CF6",
    tradeValue: "$17.3B/yr (Pharma, Gems)",
  },
  {
    id: "arc-russia-oil",
    label: "Russia Crude → India",
    startLat: 55.8,
    startLng: 60.6,
    endLat: INDIA_LAT,
    endLng: INDIA_LNG,
    color: "#F59E0B",
    tradeValue: "$46B/yr (Discounted Crude)",
  },
  {
    id: "arc-uae-corridor",
    label: "India ↔ UAE CEPA Corridor",
    startLat: INDIA_LAT,
    startLng: INDIA_LNG,
    endLat: 24.5,
    endLng: 54.6,
    color: "#22C55E",
    tradeValue: "$100B/yr (CEPA)",
  },
  {
    id: "arc-singapore-eastAsia",
    label: "India → Singapore / East Asia",
    startLat: INDIA_LAT,
    startLng: INDIA_LNG,
    endLat: 1.35,
    endLng: 103.82,
    color: "#06B6D4",
    tradeValue: "$32B/yr (ASEAN Trade)",
  },
];

// Risk color mapping
export const riskColors: Record<RiskLevel, string> = {
  critical: "#EF4444",
  high: "#F97316",
  moderate: "#EAB308",
  stable: "#22C55E",
};

// Risk point size
export const riskSize: Record<RiskLevel, number> = {
  critical: 0.7,
  high: 0.55,
  moderate: 0.42,
  stable: 0.3,
};
