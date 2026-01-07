import { Navigation, AlertCircle, Construction } from "lucide-react";

const alerts = [
  { id: 1, type: "accident", location: "Via Roma", severity: "high" },
  {
    id: 2,
    type: "construction",
    location: "North Ring Road",
    severity: "medium",
  },
  { id: 3, type: "traffic", location: "City Center", severity: "critical" },
];

const severityColors = {
  low: "bg-green-200 text-green-800",
  medium: "bg-yellow-200 text-yellow-800",
  high: "bg-orange-200 text-orange-800",
  critical: "bg-red-200 text-red-800",
};

export default function TrafficMap() {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gray-200">
              <Navigation className="w-5 h-5 text-gray-800" />
            </div>
            <div>
              <h3 className="text-lg font-semibold ">Traffic Map</h3>
              <p className="text-sm text-gray-500">Road conditions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="relative h-60">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {/* Main roads */}
            <div className="absolute top-1/2 left-0 right-0 h-3 bg-gray-400 opacity-60 transform -translate-y-1/2" />
            <div className="absolute top-0 bottom-0 left-1/2 w-3 bg-gray-400 opacity-60 transform -translate-x-1/2" />

            {/* Traffic indicators */}
            <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-green-500 animate-ping" />
            <div
              className="absolute top-3/4 right-1/4 w-4 h-4 rounded-full bg-red-500 animate-ping"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full bg-yellow-500 animate-ping"
              style={{ animationDelay: "1s" }}
            />
          </div>
        </div>

        {/* Legend overlay */}
        <div className="absolute bottom-4 left-4 flex items-center gap-4 bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">Smooth</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-xs text-gray-500">Slow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-gray-500">Blocked</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="p-4 border-t border-gray-300">
        <p className="text-xs text-gray-500 mb-5">ACTIVE ALERTS</p>
        <div className="flex flex-wrap gap-2">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                severityColors[alert.severity]
              }`}
            >
              {alert.type === "construction" ? (
                <Construction className="w-3 h-3" />
              ) : (
                <AlertCircle className="w-3 h-3" />
              )}
              {alert.location}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
