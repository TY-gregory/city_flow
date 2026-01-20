// citySlice.js
import { createSlice } from "@reduxjs/toolkit";

const citySlice = createSlice({
  name: "city",
  initialState: {
    current: "milan",
  },
  reducers: {
    setCity(state, action) {
      state.current = action.payload;
    },
  },
});

export const { setCity } = citySlice.actions;
export default citySlice.reducer;
