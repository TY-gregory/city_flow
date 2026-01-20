import { createSlice } from "@reduxjs/toolkit";
import { citiesData } from "../mock/server";
import { setCity } from "./citySlice"; // 👈 ascolta la city globale

const DEFAULT_CITY = "milan";

const updateTraffic = (data) =>
  data.map((item) => ({
    ...item,
    traffic: Math.max(
      200,
      item.traffic + Math.floor(Math.random() * 400 - 200),
    ),
    transport: Math.max(
      20,
      item.transport + Math.floor(Math.random() * 20 - 10),
    ),
  }));

const trafficSlice = createSlice({
  name: "traffic",

  initialState: {
    data: citiesData[DEFAULT_CITY].traffic.chartData,
    lastUpdated: null,
  },

  reducers: {
    // Simula aggiornamento realtime
    tickTraffic(state) {
      state.data = updateTraffic(state.data);
      state.lastUpdated = new Date().toISOString();
    },
  },

  extraReducers: (builder) => {
    // 🔑 reagisce al cambio città globale
    builder.addCase(setCity, (state, action) => {
      const city = action.payload;
      state.data = citiesData[city].traffic.chartData;
      state.lastUpdated = null;
    });
  },
});

export const { tickTraffic } = trafficSlice.actions;
export default trafficSlice.reducer;
