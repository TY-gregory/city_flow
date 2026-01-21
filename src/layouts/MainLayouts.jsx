// Importa il "segnaposto" per le rotte figlie (dove appariranno le tue pagine)
import { Outlet } from "react-router-dom";
// Importa gli hook di MUI per accedere ai breakpoint del tema e alla responsività
import { useTheme, useMediaQuery } from "@mui/material";
// Importa il componente per la ricerca della città (nella barra in alto)
import CitySearch from "../components/SearchCity";
// Importa la barra laterale di navigazione
import Sidebar from "../components/SideBar";
// Importa il footer che abbiamo creato insieme
import Footer from "../components/Footer";

// Definisce la larghezza fissa della Sidebar (espressa in pixel)
const drawerWidth = 240;

export default function MainLayout({ isDarkMode, toggleTheme }) {
  // Inizializza l'accesso alle variabili del tema MUI (colori, spaziature, ecc.)
  const theme = useTheme();
  // Rileva se lo schermo è "Desktop" (larghezza superiore a 600px di default per MUI)
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    // Contenitore Esterno: usa flex per mettere Sidebar e Main uno accanto all'altro
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Visualizza la Sidebar passandogli larghezza e stato del tema */}
      <Sidebar
        drawerWidth={drawerWidth}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* Barra superiore (Header) */}
      <header
        style={{
          position: "fixed", // Resta fissa in alto mentre si scende nella pagina
          top: 0,
          // Se è desktop, si sposta a destra per non coprire la sidebar, altrimenti occupa tutto il bordo
          left: isDesktop ? drawerWidth : 0,
          right: 0,
          height: "64px", // Altezza standard per le AppBar
          display: "flex", // Allinea gli elementi interni (SearchCity) al centro
          alignItems: "center",
          padding: "0 24px", // Spazio interno ai lati
          background: "transparent", // Sfondo trasparente
          backdropFilter: "blur(10px)", // Effetto vetro sfocato (Glassmorphism)
          color: "#fff",
          zIndex: 1000, // Assicura che l'header sia sempre sopra il contenuto
        }}
      >
        {/* Contenitore interno dell'header per la ricerca */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CitySearch />
        </div>
      </header>

      {/* Area Contenuto Principale (Main) */}
      <main
        style={{
          flexGrow: 1, // Dice al main di occupare tutto lo spazio rimanente a destra
          // Crea lo spazio a sinistra per la sidebar (solo se siamo su desktop)
          marginLeft: isDesktop ? `${drawerWidth}px` : 0,
          paddingTop: "64px", // Evita che il contenuto finisca SOTTO l'header fisso
          // Cambia colore di sfondo in base alla Dark Mode
          backgroundColor: isDarkMode ? "#121212" : "#f5f5f5",
          color: isDarkMode ? "#fff" : "#000",
          display: "flex", // Trasforma il main in un contenitore Flex...
          flexDirection: "column", // ...che dispone gli elementi in verticale (Content + Footer)
          minHeight: "100vh", // Garantisce che il main sia alto almeno quanto lo schermo
        }}
      >
        {/* Contenitore della Pagina (Outlet) */}
        <div
          style={{
            padding: "24px", // Spazio tra il bordo e il contenuto della pagina
            flexGrow: 1, // IMPORTANTE: Si allunga per spingere il Footer verso il basso
          }}
        >
          {/* Qui React Router inietterà Dash_Board, Trans_Port, ecc. */}
          <Outlet />
        </div>

        {/* Footer: posizionato alla fine del flusso verticale (dopo il flexGrow dell'Outlet) */}
        <Footer />
      </main>
    </div>
  );
}
