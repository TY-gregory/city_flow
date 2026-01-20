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

// Vehicle icon helper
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
    Maintenance: {
      bg: "bg-red-100",
      text: "text-red-700",
      icon: Wrench,
    },
  };

  return (
    <div className="h-[405px] flex flex-col rounded-xl border border-gray-300 p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between shrink-0">
        <div>
          <h3 className="text-base font-semibold">Transport</h3>
          <p className="text-xs text-gray-500">Live status</p>
        </div>

        <Link
          to="/transport"
          className="flex items-center gap-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          GO LIVE
        </Link>
      </div>

      {/* Scrollable area */}
      <div className="flex-1 overflow-y-auto pr-2 transport-native-scroll">
        <div className="space-y-2">
          {transportData.map((item) => {
            const style = statusStyles[item.status];
            const StatusIcon = style?.icon;

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 p-3 transition hover:bg-gray-50"
              >
                {/* Vehicle */}
                <div className="flex min-w-0 items-center gap-2">
                  <span className="rounded-sm border border-green-300 p-1 text-green-600">
                    {getVehicleIcon(item.icon)}
                  </span>
                  <p className="truncate text-sm font-medium">{item.vehicle}</p>
                </div>

                {/* Status */}
                <div
                  className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs ${style?.bg} ${style?.text}`}
                >
                  {StatusIcon && <StatusIcon className="h-3 w-3" />}
                  {item.status}
                </div>

                {/* Occupancy */}
                <span className="whitespace-nowrap text-xs text-gray-500">
                  {item.occupancy}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
