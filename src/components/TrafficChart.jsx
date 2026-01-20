import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { tickTraffic } from "../redux/traffiicChartSlice";

export default function TrafficChart() {
  // Dispatch per inviare azioni a Redux
  const dispatch = useDispatch();

  // Legge i dati di traffico dallo stato globale
  const data = useSelector((state) => state.traffic.data);

  /**
   * useEffect
   * Simula un aggiornamento real-time dei dati
   * Dispatcha tickTraffic ogni 2 secondi
   */
  useEffect(() => {
    console.log("INTERVAL STARTED");

    const interval = setInterval(() => {
      console.log("DISPATCH tickTraffic");
      dispatch(tickTraffic());
    }, 2000);

    return () => clearInterval(interval);
  }, [dispatch]);

  // Configurazione del grafico
  const title = "Traffic Flow";
  const dataKey = "traffic";
  const color = "cyan";
  const unit = "vehicles";

  return (
    <div className="h-[405px] rounded-2xl p-6 border border-gray-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-gray-500">Latest real-time data</p>
        </div>

        {/* Indicatore LIVE */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-gray-500">LIVE</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            {/* Gradiente area */}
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

            {/* Asse X */}
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#555", fontSize: 11 }}
            />

            {/* Asse Y */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#555", fontSize: 11 }}
              width={40}
            />

            {/* Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "#222",
                border: "1px solid #333",
                borderRadius: "12px",
              }}
              labelStyle={{ color: "#fff" }}
              formatter={(value) => [`${value} ${unit}`, title]}
            />

            {/* Area del grafico */}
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
