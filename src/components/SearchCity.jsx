import { Autocomplete, TextField, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { citiesData } from "../mock/server";
import { setCity } from "../redux/citySlice"; // ✅ cambia qui

export default function CitySearch() {
  const dispatch = useDispatch();
  const cityKey = useSelector((state) => state.city.current); // ✅ ora viene da citySlice

  const cities = Object.entries(citiesData).map(([key, city]) => ({
    key,
    label: `${city.name}, ${city.country}`,
  }));

  const value = cities.find((c) => c.key === cityKey) || null;

  return (
    <Box sx={{ ml: 10, width: 280 }}>
      <Autocomplete
        size="small"
        options={cities}
        value={value}
        isOptionEqualToValue={(o, v) => o.key === v.key}
        onChange={(_, newValue) => {
          if (newValue) dispatch(setCity(newValue.key)); // ✅ dispatch solo citySlice
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search city"
            placeholder="Type a city..."
          />
        )}
      />
    </Box>
  );
}
