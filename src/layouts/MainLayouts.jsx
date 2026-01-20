// Importiamo Outlet per rendere le pagine figlie di react-router
import { Outlet } from "react-router-dom";

// Import MUI per gestire media query responsive
import { useTheme, useMediaQuery } from "@mui/material";

// Componenti custom
import CitySearch from "../components/SearchCity";
import Sidebar from "../components/SideBar";

// Larghezza del drawer desktop
const drawerWidth = 240;

export default function MainLayout({ isDarkMode, toggleTheme }) {
  // Recuperiamo il tema per usare le breakpoint MUI
  const theme = useTheme();

  // Booleano per capire se siamo su desktop (schermo >= 'sm')
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    // Wrapper principale: flex per sidebar + contenuto
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar: drawer responsive */}
      <Sidebar
        drawerWidth={drawerWidth}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* AppBar trasparente */}
      <header
        style={{
          position: "fixed", // sempre in alto
          top: 0,
          left: isDesktop ? drawerWidth : 0, // spostato solo se desktop
          right: 0,
          height: "64px", // altezza standard AppBar
          display: "flex",
          alignItems: "center",
          padding: "0 24px", // padding orizzontale
          background: "transparent", // trasparente con effetto glass
          backdropFilter: "blur(10px)",
          color: "#fff",
          zIndex: 1000, // sopra tutto
        }}
      >
        {/* Contenuto dell'AppBar */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CitySearch />
        </div>
      </header>

      {/* Contenuto principale */}
      <main
        style={{
          flexGrow: 1, // occupa tutto lo spazio disponibile
          marginLeft: isDesktop ? `${drawerWidth}px` : 0, // margine solo desktop
          paddingTop: "64px", // spazio per l'AppBar
          backgroundColor: isDarkMode ? "#121212" : "#f5f5f5",
          color: isDarkMode ? "#fff" : "#000",
          minHeight: "100vh",
        }}
      >
        {/* Wrapper interno per padding */}
        <div style={{ padding: "24px" }}>
          <Outlet /> {/* Qui vengono renderizzate le pagine figlie */}
        </div>
      </main>
    </div>
  );
}
