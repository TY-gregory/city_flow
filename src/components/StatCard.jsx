import { LineChart, Line, Area, ResponsiveContainer } from "recharts";

export default function StatsCard({
  title,
  number,
  icon,
  data,
  darkMode,
  trend = 0,
}) {
  const color = darkMode ? "#b794f4" : "#7c3aed";
  const gradient = `g-${title.replace(/\s+/g, "")}`;

  // Badge trend dinamico
  const trendColor =
    trend > 0
      ? "text-green-700 dark:text-green-300 bg-green-500/20 dark:bg-green-400/15 border-green-500/20 dark:border-green-400/20"
      : trend < 0
        ? "text-red-700 dark:text-red-300 bg-red-500/20 dark:bg-red-400/15 border-red-500/20 dark:border-red-400/20"
        : "text-gray-700 dark:text-gray-300 bg-gray-500/10 dark:bg-gray-400/10 border-gray-500/20 dark:border-gray-400/20";

  return (
    <div
      className={`
        relative rounded-3xl p-6
        w-full h-full
        flex flex-col
        backdrop-blur-xl
        border border-white/15 dark:border-white/20
        shadow-xl
       
      `}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-xs uppercase tracking-wider opacity-70">{title}</h3>
        <div className="p-2 rounded-xl flex items-center justify-center   border border-white/10">
          {icon}
        </div>
      </div>

      {/* NUMERO + TREND */}
      <div className="flex items-center justify-between mt-1 mb-2">
        <p className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
          {number}
        </p>

        <span
          className={`text-xs px-2 py-1 rounded-lg font-semibold ${trendColor}`}
        >
          {trend > 0 ? `+${trend}%` : trend < 0 ? `${trend}%` : "0%"}
        </span>
      </div>

      {/* GRAFICO */}
      <div className="flex-1 pt-1">
        <ResponsiveContainer width="100%" height={60}>
          <LineChart data={data}>
            <defs>
              <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.45} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke="none"
              fill={`url(#${gradient})`}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
