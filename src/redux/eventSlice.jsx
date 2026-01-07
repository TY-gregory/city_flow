import { createSlice } from "@reduxjs/toolkit";
import { events } from "../mock/server";

// Utilità: estrarre l'ora da "HH:MM"
function getHour(timeString) {
  return parseInt(timeString.split(":")[0], 10);
}

// Calcolo impact basato sul rapporto percentuale
function calculateImpact(attendees, maxAttendees) {
  const ratio = attendees / maxAttendees;
  if (ratio < 0.3) return "low";
  if (ratio < 0.6) return "medium";
  if (ratio < 0.85) return "high";
  return "critical";
}

// Slice
const eventsSlice = createSlice({
  name: "events",
  initialState: {
    list: events.map((e) => ({
      ...e,
      currentPhase: 0, // fase corrente
      phaseProgress: 0, // progressione 0-1 nella fascia
      attendees: 0, // inizialmente 0
      impact: "low", // inizialmente low
    })),
  },
  reducers: {
    tick(state) {
      const currentHour = new Date().getHours();

      state.list = state.list.map((event) => {
        let { currentPhase, phaseProgress } = event;
        const phase = event.time[currentPhase];

        const startHour = getHour(phase.start);
        const endHour = getHour(phase.end);

        // durata fascia (gestione fascia oltre mezzanotte)
        const phaseLength =
          endHour >= startHour ? endHour - startHour : 24 - startHour + endHour;

        // incremento progressione proporzionale alla fascia
        // ogni tick simula avanzamento di 1 ora proporzionale alla durata
        phaseProgress += 1 / phaseLength;

        // se la fascia è finita
        if (phaseProgress >= 1) {
          currentPhase = (currentPhase + 1) % event.time.length;
          phaseProgress = 0;
        }

        // calcolo progressivo degli attendees
        // parte dal 30% e cresce fino al 100% durante la fascia
        const attendees = Math.round(
          event.maxAttendees * 0.3 + phaseProgress * event.maxAttendees * 0.7
        );

        return {
          ...event,
          currentPhase,
          phaseProgress,
          attendees,
          impact: calculateImpact(attendees, event.maxAttendees),
        };
      });
    },
  },
});

export const { tick } = eventsSlice.actions;
export default eventsSlice.reducer;
