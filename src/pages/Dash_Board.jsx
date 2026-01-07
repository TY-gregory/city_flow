import { Grid, Box } from "@mui/material";

import WeatherCard from "../components/WeatherCard";
import TraffiChart from "../components/TrafficChart";
import DataCardGrid from "../components/DataCardGrid";
import TransportStatus from "../components/TransPortMini";
import TrafficMap from "../components/TrafficMap";
import { EventsList } from "../components/EventsList";

export default function Dash_Board() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {/* DATA CARD – TUTTA LA RIGA */}
        <Grid size={{ xs: 12 }}>
          <DataCardGrid />
        </Grid>

        {/* SOTTO: CHART + WEATHER */}
        <Grid size={{ xs: 12, md: 4 }}>
          <TraffiChart />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <WeatherCard />
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <TrafficMap />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <TransportStatus />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <EventsList />
        </Grid>
      </Grid>
    </Box>
  );
}
