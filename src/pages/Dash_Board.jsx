import { Grid, Box } from "@mui/material";

import WeatherCard from "../components/WeatherCard";
import TraffiChart from "../components/TrafficChart";
import DataCardGrid from "../components/DataCardGrid";
import TransportStatus from "../components/TransPortMini";

import { EventsList } from "../components/EventsList";
import { citiesData } from "../mock/server";
import { useSelector } from "react-redux";

export default function Dash_Board() {
  const cityKey = useSelector((state) => state.events.city);

  const city = citiesData[cityKey];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {/* DATA CARD – TUTTA LA RIGA */}
        <Grid size={{ xs: 12 }}>
          <DataCardGrid />
        </Grid>

        {/* SOTTO: CHART + WEATHER */}
        <Grid size={{ xs: 12, md: 4 }}>
          <TransportStatus />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <WeatherCard />
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <EventsList />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <TraffiChart />
        </Grid>
      </Grid>
    </Box>
  );
}
