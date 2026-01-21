// Import delle icone SVG dalla libreria lucide-react
// Ogni icona è un componente React
import { Calendar, MapPin, Users, Clock } from "lucide-react";

// Import dell'hook useSelector per leggere lo stato globale Redux
import { useSelector } from "react-redux";

// Componente che mostra la lista degli eventi del giorno
export function EventsList() {
  // Estrae dallo store Redux la lista degli eventi
  // state.events.list è lo slice che contiene gli eventi
  const events = useSelector((state) => state.events.list);

  // Oggetto che associa il livello di impatto
  // alle classi Tailwind per colore di sfondo, testo e bordo
  const impactStyles = {
    low: "bg-green-100 text-green-700 border-green-200", // impatto basso
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200", // impatto medio
    high: "bg-orange-100 text-orange-700 border-orange-200", // impatto alto
    critical: "bg-red-100 text-red-700 border-red-200", // impatto critico
  };

  // JSX restituito dal componente
  return (
    // Contenitore principale della card eventi
    // Altezza fissa, bordi arrotondati, ombra e animazione hover
    <div className="h-[405px] rounded-xl p-4 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
      {/* Header superiore della card */}
      <div className="flex items-center justify-between mb-4">
        {/* Sezione sinistra dell'header */}
        <div className="flex items-center gap-3">
          {/* Wrapper dell'icona calendario */}
          <div className="p-2 rounded-lg">
            {/* Icona calendario con dimensione e colore personalizzati */}
            <Calendar className="w-8 h-8 text-purple-400" />
          </div>

          {/* Testo dell'header */}
          <div>
            {/* Titolo principale */}
            <h3 className="text-base font-semibold text-purple-400">
              Today’s Events
            </h3>

            {/* Sottotitolo descrittivo */}
            <p className="text-xs text-gray-500">Traffic impact</p>
          </div>
        </div>

        {/* Numero totale di eventi presenti */}
        <span className="text-xl font-bold">{events.length}</span>
      </div>

      {/* Contenitore della lista eventi */}
      <div className="space-y-2">
        {/* Ciclo sugli eventi per renderizzare ogni card */}
        {events.map((event) => {
          // Recupera la fascia oraria corrente
          // event.currentPhase indica la fase attiva
          // event.time contiene tutte le fasce temporali
          const currentTime = event.time[event.currentPhase];

          // JSX della singola card evento
          return (
            <div
              // Chiave unica per React
              key={event.id}
              // Stili della card evento
              className="p-3 rounded-lg border border-gray-100 hover:bg-white/20 transition hover:text-purple-400"
            >
              {/* Riga superiore: titolo evento + badge impatto */}
              <div className="flex items-start justify-between mb-1">
                {/* Titolo dell'evento */}
                <h4 className="text-sm font-medium">{event.title}</h4>

                {/* Badge che mostra il livello di impatto */}
                <span
                  // Classi dinamiche in base all'impatto
                  className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                    impactStyles[event.impact]
                  }`}
                >
                  {/* Testo dell'impatto (low, medium, ecc.) */}
                  {event.impact}
                </span>
              </div>

              {/* Sezione inferiore con i dettagli dell'evento */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                {/* Località dell'evento */}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {event.location}
                </span>

                {/* Orario dell'evento nella fase corrente */}
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {currentTime.start}–{currentTime.end}
                </span>

                {/* Numero di partecipanti formattato */}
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
