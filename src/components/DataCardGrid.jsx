import { ArrowUp, ArrowDown, Activity, Cloud, Bell, Truck } from "lucide-react";

/* ======================
   CARD CONFIG
====================== */
const cardsData = [
  {
    type: "traffic",
    title: "Traffic",
    value: 1200,
    unit: "vehicles",
    change: 15,
    icon: <Activity className="w-5 h-5" />,
    subtitle: "Compared to last hour",
  },
  {
    type: "weather",
    title: "Weather",
    value: 22,
    unit: "°C",
    change: -5,
    icon: <Cloud className="w-5 h-5" />,
    subtitle: "Compared to yesterday",
  },
  {
    type: "events",
    title: "Events",
    value: 7,
    unit: "incidents",
    change: 2,
    icon: <Bell className="w-5 h-5" />,
    subtitle: "Compared to last week",
  },
  {
    type: "transport",
    title: "Transport",
    value: 85,
    unit: "%",
    change: 10,
    icon: <Truck className="w-5 h-5" />,
    subtitle: "Compared to yesterday",
  },
];

/* ======================
   STYLE MAP
====================== */
const CARD_STYLES = {
  traffic: {
    border: "border-cyan-500",
    shadow: "hover:shadow-cyan-300",
    iconBg: "text-cyan-100 text-cyan-700",
    progress: "bg-cyan-500",
  },
  weather: {
    border: "border-blue-500",
    shadow: "hover:shadow-blue-300",
    iconBg: "text-blue-100 text-blue-700",
    progress: "bg-blue-500",
  },
  events: {
    border: "border-purple-500",
    shadow: "hover:shadow-purple-300",
    iconBg: "text-purple-100 text-purple-700",
    progress: "bg-purple-500",
  },
  transport: {
    border: "border-green-500",
    shadow: "hover:shadow-green-300",
    iconBg: "text-green-100 text-green-700",
    progress: "bg-green-500",
  },
};

/* ======================
   COMPONENT
====================== */
export default function DataCardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
      {cardsData.map((card) => {
        const isPositive = card.change >= 0;
        const style = CARD_STYLES[card.type];

        return (
          <div
            key={card.type}
            className={`
              rounded-2xl p-4 border
              ${style.border}
              ${style.shadow}
         
              transition-all duration-150
              hover:scale-[1.02]
              flex flex-col
            `}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div
                className={`p-3 rounded-xl flex items-center justify-center ${style.iconBg}`}
              >
                {card.icon}
              </div>

              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  isPositive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isPositive ? (
                  <ArrowUp className="w-3 h-3" />
                ) : (
                  <ArrowDown className="w-3 h-3" />
                )}
                {Math.abs(card.change)}%
              </div>
            </div>

            {/* Title & Value */}
            <p className="text-sm text-gray-500 mb-1">{card.title}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{card.value}</span>
              {card.unit && (
                <span className="text-sm text-gray-500">{card.unit}</span>
              )}
            </div>

            {/* Subtitle */}
            {card.subtitle && (
              <p className="text-xs text-gray-500 mt-2">{card.subtitle}</p>
            )}

            {/* Progress */}
            <div className="mt-4 h-1 rounded-full bg-gray-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  isPositive ? style.progress : "bg-red-500"
                }`}
                style={{
                  width: `${Math.min(Math.abs(card.change) * 5, 100)}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
