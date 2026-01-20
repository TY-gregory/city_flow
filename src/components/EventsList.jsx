import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { useSelector } from "react-redux";

export function EventsList() {
  const events = useSelector((state) => state.events.list);

  const impactStyles = {
    low: "bg-green-100 text-green-700 border-green-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    high: "bg-orange-100 text-orange-700 border-orange-200",
    critical: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div className=" h-[405px] rounded-xl p-4 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg">
            <Calendar className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-purple-400">
              Today’s Events
            </h3>
            <p className="text-xs text-gray-500">Traffic impact</p>
          </div>
        </div>

        <span className="text-xl font-bold">{events.length}</span>
      </div>

      {/* Events */}
      <div className="space-y-2">
        {events.map((event) => {
          const currentTime = event.time[event.currentPhase]; // mostra la fascia corrente

          return (
            <div
              key={event.id}
              className="p-3 rounded-lg border border-gray-100 hover:bg-white/20 transition hover:text-purple-400"
            >
              <div className="flex items-start justify-between mb-1">
                <h4 className="text-sm font-medium ">{event.title}</h4>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                    impactStyles[event.impact]
                  }`}
                >
                  {event.impact}
                </span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {event.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {currentTime.start}–{currentTime.end}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {event.attendees.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
