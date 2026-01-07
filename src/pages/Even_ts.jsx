import { useSelector } from "react-redux";
import EventCard from "../components/EventsCard";

export default function Even_ts() {
  // 🔹 legge i dati UNA SOLA VOLTA dallo store
  const events = useSelector((state) => state.events.list);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient Glow Background */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "3s" }}
      />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-14">
        <header className="relative text-center mb-16 md:mb-24">
          {/* Elemento decorativo di sfondo sfumato */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-3xl" />

          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter italic">
            <span className="bg-clip-text text-transparent bg-linear-to-r from-primary via-cyan-500 to-accent animate-gradient-x">
              EVENTS
            </span>
          </h1>

          <p className="text-muted-foreground text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed uppercase tracking-[0.2em]">
            Unforgettable moments{" "}
            <span className="text-foreground font-medium">start here</span>
          </p>

          <div className="mt-8 flex justify-center items-center gap-4">
            <div className="h-px w-12 bg-primary/50" />
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <div className="h-px w-12 bg-primary/50" />
          </div>
        </header>
        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* 🔥 la card riceve SOLO l'evento */}
              <EventCard event={event} />
            </div>
          ))}
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--accent)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  );
}
