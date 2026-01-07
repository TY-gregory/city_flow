import { useSelector } from "react-redux";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function TraffiChart() {
  const data = useSelector((state) => state.traffic.data);
  console.log("TRAFFIC DATA", data);
  // Valori inventati per funzionare subito
  const title = "Traffic Flow";
  const dataKey = "traffic";
  const color = "cyan"; // blue
  const unit = "vehicles";

  return (
    <div className="rounded-2xl p-6 border border-gray-300 ">
      {/* Header */}
      <div className="flex items-center justify-between mb-13">
        <div>
          <h3 className="text-lg font-semibold ">{title}</h3>
          <p className="text-sm text-gray-500">Latest real-time data</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-gray-500">LIVE</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id={`gradient-${dataKey}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#555", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#555", fontSize: 11 }}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#222",
                border: "1px solid #333",
                borderRadius: "12px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              }}
              labelStyle={{ color: "#fff" }}
              formatter={(value) => [`${value} ${unit}`, title]}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fill={`url(#gradient-${dataKey})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
