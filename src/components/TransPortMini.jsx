import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CheckCircle,
  AlertTriangle,
  Wrench,
  Bus,
  Train,
  Bike,
  Car,
} from "lucide-react";

// helper icons
const getVehicleIcon = (type) => {
  switch (type) {
    case "bus":
      return <Bus size={18} />;
    case "tram":
    case "train":
      return <Train size={18} />;
    case "bike":
      return <Bike size={18} />;
    case "car":
      return <Car size={18} />;
    default:
      return null;
  }
};

export default function TransportStatus() {
  const transportData = useSelector((state) => state.transport.data);

  const filteredData = transportData.map((item) => ({
    id: item.id,
    name: item.vehicle,
    status: item.status,
    occupancy: item.occupancy,
    delay: item.delay,
    icon: item.icon,
  }));

  const statusStyles = {
    "On Time": {
      bg: "bg-green-100",
      text: "text-green-700",
      icon: CheckCircle,
    },
    Delayed: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      icon: AlertTriangle,
    },
    Maintenance: { bg: "bg-red-100", text: "text-red-700", icon: Wrench },
  };

  return (
    <div className="rounded-xl p-4 border border-gray-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold">Transport</h3>
          <p className="text-xs text-gray-500">Live status</p>
        </div>

        <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
          <Link to="/transport">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            GO LIVE
          </Link>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {filteredData.map((item) => {
          const style = statusStyles[item.status];
          const StatusIcon = style?.icon;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
            >
              {/* Name */}
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-sm border border-green-300 text-green-600">
                  {getVehicleIcon(item.icon)}
                </span>
                <p className="text-sm font-medium">{item.name}</p>
              </div>

              {/* Status */}
              <div
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${style?.bg} ${style?.text}`}
              >
                {StatusIcon && <StatusIcon className="w-3 h-3" />}
                {item.status}
              </div>

              {/* Occupancy */}
              <span className="text-xs text-gray-500">{item.occupancy}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
