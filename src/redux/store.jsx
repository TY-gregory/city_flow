import { configureStore } from "@reduxjs/toolkit";
import transportReducer from "./transportSlice";
import trafficReducer from "./traffiicChartSlice";
import eventsReducer from "./eventSlice";
import cityReducer from "./citySlice"; // ✅ aggiungi questo
export const store = configureStore({
  reducer: {
    city: cityReducer, // ✅ citySlice
    transport: transportReducer,
    traffic: trafficReducer,
    events: eventsReducer,
  },
});
