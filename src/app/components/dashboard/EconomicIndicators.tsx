import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from "recharts";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];

const inflationData = months.map((month, i) => ({
  month,
  inflation: [4.2, 4.5, 4.8, 5.1, 5.6, 5.9, 6.2, 6.8, 7.1][i],
  baseline: [4.0, 4.0, 4.2, 4.3, 4.4, 4.5, 4.5, 4.6, 4.7][i],
}));

const commodityData = months.map((month, i) => ({
  month,
  oil: [82, 85, 90, 88, 95, 98, 103, 108, 112][i],
  coal: [140, 145, 138, 142, 155, 162, 158, 165, 171][i],
  gold: [2010, 2045, 2080, 2095, 2120, 2150, 2190, 2230, 2270][i],
}));

const industrialData = months.map((month, i) => ({
  month,
  output: [102, 98, 101, 99, 95, 92, 89, 87, 91][i],
  forecast: [103, 100, 102, 101, 98, 96, 94, 95, 98][i],
}));

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "rgba(10,22,40,0.95)",
          border: "1px solid rgba(59,130,246,0.3)",
          borderRadius: 8,
          padding: "8px 12px",
          backdropFilter: "blur(12px)",
        }}
      >
        <p style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#94A3B8", marginBottom: 4 }}>{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div className="rounded-full" style={{ width: 6, height: 6, background: entry.color }} />
            <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#CBD5E1" }}>
              {entry.name}: <strong style={{ color: entry.color }}>{entry.value}</strong>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function EconomicIndicators() {
  return (
    <div className="flex flex-col gap-5">
      {/* Inflation */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#CBD5E1", fontWeight: 600 }}>
            Inflation Pressure Forecast
          </span>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
            <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#EF4444", fontWeight: 700 }}>7.1%</span>
            <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#EF4444" }}>↑ Projected</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={inflationData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="inflationGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="baseline" stroke="#3B82F6" strokeWidth={1} strokeDasharray="4 4" fill="none" name="Baseline" dot={false} />
            <Area type="monotone" dataKey="inflation" stroke="#EF4444" strokeWidth={2} fill="url(#inflationGrad)" name="Forecast" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Commodity Prices */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#CBD5E1", fontWeight: 600 }}>
            Commodity Price Trends
          </span>
          <div className="flex items-center gap-3">
            {[{ name: "Oil", color: "#F59E0B" }, { name: "Coal", color: "#94A3B8" }, { name: "Gold", color: "#FCD34D" }].map(item => (
              <div key={item.name} className="flex items-center gap-1">
                <div className="rounded-full" style={{ width: 6, height: 6, background: item.color }} />
                <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#64748B" }}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <LineChart data={commodityData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="oil" stroke="#F59E0B" strokeWidth={2} dot={false} name="Oil ($/bbl)" />
            <Line type="monotone" dataKey="coal" stroke="#94A3B8" strokeWidth={1.5} dot={false} name="Coal ($/t)" strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Industrial Output */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 12, color: "#CBD5E1", fontWeight: 600 }}>
            Industrial Output Risk Index
          </span>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}>
            <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, color: "#F59E0B", fontWeight: 700 }}>91</span>
            <span style={{ fontFamily: "Roboto, sans-serif", fontSize: 9, color: "#F59E0B" }}>pts</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={90}>
          <AreaChart data={industrialData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="industrialGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" />
            <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#475569", fontFamily: "Roboto" }} axisLine={false} tickLine={false} domain={[80, 110]} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="forecast" stroke="#475569" strokeWidth={1} strokeDasharray="4 3" fill="none" name="Forecast" dot={false} />
            <Area type="monotone" dataKey="output" stroke="#3B82F6" strokeWidth={2} fill="url(#industrialGrad)" name="Output Index" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
