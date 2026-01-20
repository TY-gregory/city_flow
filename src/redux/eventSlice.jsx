/**
 * SLICE: events
 * Gestisce gli eventi cittadini (concerti, fiere, ecc.)
 * Simula l’evoluzione nel tempo degli eventi e il loro impatto sulla città
 */

import { createSlice } from "@reduxjs/toolkit";
import { citiesData } from "../mock/server";
import { setCity } from "./citySlice"; // action globale per il cambio città

/**
 * ======================
 * FUNZIONI DI UTILITÀ
 * ======================
 */

/**
 * Estrae l’ora da una stringa nel formato "HH:MM"
 * Serve per lavorare sugli orari delle fasi degli eventi
 */
function getHour(timeString) {
  return parseInt(timeString.split(":")[0], 10);
}

/**
 * Calcola l’impatto di un evento sulla città
 * in base al numero di partecipanti rispetto al massimo
 */
function calculateImpact(attendees, maxAttendees) {
  const ratio = attendees / maxAttendees;

  if (ratio < 0.3) return "low";
  if (ratio < 0.6) return "medium";
  if (ratio < 0.85) return "high";
  return "critical";
}

/**
 * Inizializza gli eventi per una città
 * Aggiunge campi dinamici che serviranno per la simulazione
 */
function initEvents(city) {
  return (citiesData[city].events || []).map((event) => ({
    ...event,

    // Fase corrente dell’evento (indice dell’array time)
    currentPhase: 0,

    // Avanzamento della fase (0 → 1)
    phaseProgress: 0,

    // Numero di partecipanti attuali
    attendees: 0,

    // Impatto iniziale
    impact: "low",
  }));
}

/**
 * ======================
 * SLICE REDUX
 * ======================
 */

const eventsSlice = createSlice({
  name: "events",

  // Stato iniziale
  initialState: {
    // Lista eventi inizializzata sulla città di default (Milano)
    list: initEvents("milan"),
  },

  reducers: {
    /**
     * Action che simula il passare del tempo
     * Aggiorna fase, affluenza e impatto degli eventi
     */
    tick(state) {
      // Ora corrente (può servire per logica futura)
      const currentHour = new Date().getHours();

      state.list = state.list.map((event) => {
        let { currentPhase, phaseProgress } = event;

        // Fase attuale dell’evento
        const phase = event.time[currentPhase];

        // Orari di inizio e fine fase
        const startHour = getHour(phase.start);
        const endHour = getHour(phase.end);

        // Calcolo durata fase (gestisce eventi notturni)
        const phaseLength =
          endHour >= startHour ? endHour - startHour : 24 - startHour + endHour;

        // Avanzamento progressivo della fase
        phaseProgress += 1 / phaseLength;

        // Se la fase è completata, passa alla successiva
        if (phaseProgress >= 1) {
          currentPhase = (currentPhase + 1) % event.time.length;
          phaseProgress = 0;
        }

        // Simulazione affluenza basata sull’avanzamento
        const attendees = Math.round(
          event.maxAttendees * 0.3 + phaseProgress * event.maxAttendees * 0.7,
        );

        return {
          ...event,
          currentPhase,
          phaseProgress,
          attendees,

          // Calcolo dell’impatto dell’evento sulla città
          impact: calculateImpact(attendees, event.maxAttendees),
        };
      });
    },
  },

  extraReducers: (builder) => {
    /**
     * Quando cambia la città globale,
     * re-inizializza gli eventi della nuova città
     */
    builder.addCase(setCity, (state, action) => {
      const city = action.payload;
      state.list = initEvents(city);
    });
  },
});

/**
 * ======================
 * EXPORT
 * ======================
 */

// Export dell’action
export const { tick } = eventsSlice.actions;

// Export del reducer per lo store Redux
export default eventsSlice.reducer;
