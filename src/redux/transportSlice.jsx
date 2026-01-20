/**
 * SLICE: transport
 * Gestisce i dati dei trasporti pubblici per la città selezionata
 * Utilizza Redux Toolkit e dati mock per simulare aggiornamenti in tempo reale
 */

import { createSlice } from "@reduxjs/toolkit";
import { citiesData } from "../mock/server";
import { setCity } from "./citySlice"; // action globale per il cambio città

/**
 * Funzione di utilità
 * Simula l’aggiornamento dei dati dei mezzi di trasporto
 * Riceve i dati precedenti e restituisce una nuova versione aggiornata
 */
const updateTransportData = (prevData) => {
  return prevData.map((item) => {
    // Possibili stati del mezzo
    const statuses = ["On Time", "Delayed", "Maintenance"];

    // Cambia stato solo con una certa probabilità
    const newStatus =
      Math.random() > 0.7
        ? statuses[Math.floor(Math.random() * statuses.length)]
        : item.status;

    return {
      // Mantiene le proprietà esistenti
      ...item,

      // Stato aggiornato del mezzo
      status: newStatus,

      // Percentuale di occupazione simulata
      occupancy: `${Math.floor(Math.random() * 100)}%`,

      // Orario dell’ultimo aggiornamento (HH:MM)
      lastUpdated: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),

      // Ritardo in minuti solo se il mezzo è in ritardo
      delay: newStatus === "Delayed" ? Math.floor(Math.random() * 15) : 0,
    };
  });
};

/**
 * Slice Redux
 * Contiene stato, reducers e logica di aggiornamento
 */
const transportSlice = createSlice({
  name: "transport",

  // Stato iniziale
  initialState: {
    // Dati di default della città iniziale (Milano)
    data: citiesData.milan.transport.specificTransportData,

    // Timestamp dell’ultimo aggiornamento
    lastUpdated: null,
  },

  // Reducers locali dello slice
  reducers: {
    /**
     * Action che simula l’aggiornamento periodico dei trasporti
     * Viene chiamata ad esempio tramite un timer
     */
    tickTransportData(state) {
      state.data = updateTransportData(state.data);
      state.lastUpdated = new Date().toISOString();
    },
  },

  // Reducers che reagiscono ad azioni di altri slice
  extraReducers: (builder) => {
    /**
     * Quando cambia la città globale,
     * aggiorna automaticamente i dati dei trasporti
     */
    builder.addCase(setCity, (state, action) => {
      state.data = citiesData[action.payload].transport.specificTransportData;
      state.lastUpdated = null;
    });
  },
});

// Export delle action
export const { tickTransportData } = transportSlice.actions;

// Export del reducer per lo store Redux
export default transportSlice.reducer;
