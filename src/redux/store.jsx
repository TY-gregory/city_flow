import { configureStore } from "@reduxjs/toolkit";
import transportReducer from "./transportSlice";
import trafficReducer from "./traffiicChartSlice";
import eventsReducer from "./eventSlice";
export const store = configureStore({
  reducer: {
    transport: transportReducer,
    traffic: trafficReducer,
    events: eventsReducer,
  },
});
