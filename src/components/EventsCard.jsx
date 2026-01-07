import { MapPin, Clock, Users } from "lucide-react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const EventCard = ({ event, className }) => {
  const currentTime = event.time[event.currentPhase];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl cursor-pointer",
        "aspect-4/5 md:aspect-3/4",
        "transition-all duration-500 ease-out",
        "hover:scale-[1.02] hover:shadow-event",
        className
      )}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${event.image})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-overlay opacity-80" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-cyan-500">
        <h3 className="text-lg font-semibold">{event.title}</h3>

        <div className="mt-2 space-y-1 text-sm text-gray-200">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {event.location}
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {currentTime.start} – {currentTime.end}
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            {event.attendees.toLocaleString()}
          </div>
        </div>

        {/* Impact */}
        <span className="mt-3 w-fit px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300">
          {event.impact}
        </span>

        {/* Progress */}
        <div className="mt-4 h-0.5 bg-white/20">
          <div className="h-full w-full origin-left scale-x-0 bg-purple-400 group-hover:scale-x-100 transition-transform duration-500" />
        </div>
      </div>
    </div>
  );
};

export default EventCard;
