import { createSlice } from "@reduxjs/toolkit";
import { Trafficdata } from "../mock/server";

const updateTraffic = (data) =>
  data.map((item) => ({
    ...item,
    traffic: Math.max(
      200,
      item.traffic + Math.floor(Math.random() * 400 - 200)
    ),
    weather: item.weather + Math.floor(Math.random() * 3 - 1),
    transport: Math.max(
      20,
      item.transport + Math.floor(Math.random() * 20 - 10)
    ),
  }));

const trafficSlice = createSlice({
  name: "traffic",
  initialState: {
    data: Trafficdata,
    lastUpdated: null,
  },
  reducers: {
    tickTraffic(state) {
      state.data = updateTraffic(state.data);
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const { tickTraffic } = trafficSlice.actions;
export default trafficSlice.reducer;
