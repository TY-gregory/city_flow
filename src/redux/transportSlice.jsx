import { createSlice } from "@reduxjs/toolkit";

import { specificTransportData } from "../mock/server";

// helper per aggiornare i dati (presa dal tuo hook)
const updateTransportData = (prev) => {
  return prev.map((item) => {
    const statuses = ["On Time", "Delayed", "Maintenance"];

    const newStatus =
      Math.random() > 0.7
        ? statuses[Math.floor(Math.random() * statuses.length)]
        : item.status;

    return {
      ...item,
      status: newStatus,
      occupancy: `${Math.floor(Math.random() * 100)}%`,
      lastUpdated: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      delay: newStatus === "Delayed" ? Math.floor(Math.random() * 15) : 0,
    };
  });
};

const transportSlice = createSlice({
  name: "transport",
  initialState: { data: specificTransportData, lastUpdated: null },
  reducers: {
    tickTransportData(state) {
      state.data = updateTransportData(state.data);
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const { tickTransportData } = transportSlice.actions;
export default transportSlice.reducer;
