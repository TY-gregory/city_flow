import { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  Tooltip,
} from "@mui/material";

// Import icone Material UI
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import EventIcon from "@mui/icons-material/Event";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { NavLink } from "react-router-dom";
import CityHeader from "./CityHeader";

// Componente Sidebar
export default function Sidebar({
  drawerWidth = 240,
  isDarkMode,
  toggleTheme,
}) {
  // Stato per aprire/chiudere il drawer mobile
  const [mobileOpen, setMobileOpen] = useState(false);

  // Elementi del menu
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Transport", icon: <DirectionsBusIcon />, path: "/transport" },
    { text: "Events", icon: <EventIcon />, path: "/events" },
    { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
  ];

  // Contenuto del drawer (usato sia in mobile che desktop)
  const drawerContent = (
    <Box
      sx={{
        height: "100%", // altezza piena
        display: "flex", // layout flex
        flexDirection: "column", // disposizione verticale
        py: 1, // padding verticale
      }}
    >
      {/* Header della città */}
      <CityHeader />

      {/* Lista menu */}
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={NavLink} // permette evidenziare il link attivo
            to={item.path} // percorso di navigazione
            onClick={() => setMobileOpen(false)} // chiude drawer mobile al click
            sx={{
              mx: 1, // margine orizzontale
              mb: 0.5, // margine verticale
              borderRadius: 2, // bordi arrotondati
              transition: "all 0.2s ease",
              "&.active": {
                // stile link attivo
                bgcolor: "action.selected",
                color: "primary.main",
                "& .MuiListItemIcon-root": {
                  // cambia colore icona link attivo
                  color: "primary.main",
                },
              },
              "&:hover": {
                // hover effetto
                bgcolor: "action.hover",
                pl: 2,
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>

      {/* Spacer per spingere il footer in basso */}
      <Box sx={{ flexGrow: 1 }} />

      {/* Footer: toggle tema */}
      <Box sx={{ p: 2, display: "flex", justifyContent: "center" }}>
        <Tooltip title="Toggle light / dark mode">
          <IconButton
            onClick={toggleTheme}
            aria-label="Toggle theme"
            sx={{
              transition: "transform 0.3s",
              "&:hover": { transform: "rotate(20deg)" }, // piccolo effetto hover
            }}
          >
            {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );

  return (
    <>
      {/* BOTTONE BURGER MOBILE */}
      <Box
        sx={{
          display: { sm: "none" }, // visibile solo su xs
          position: "fixed", // fissato allo schermo
          top: 12,
          left: 12,
          zIndex: 1300, // sopra tutti gli altri elementi
        }}
      >
        <IconButton onClick={() => setMobileOpen(true)}>
          <MenuIcon color="primary" />
        </IconButton>
      </Box>

      {/* DRAWER MOBILE */}
      <Drawer
        variant="temporary" // drawer temporaneo (si chiude cliccando fuori)
        open={mobileOpen} // stato apertura
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }} // migliora performance mobile
        anchor="left" // appare da sinistra
        sx={{
          display: { xs: "block", sm: "none" }, // solo mobile
          "& .MuiDrawer-paper": {
            width: "80%", // drawer mobile più largo, puoi cambiare a 100%
            maxWidth: 300, // larghezza massima per mobile
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* DRAWER DESKTOP */}
      <Drawer
        variant="permanent" // sempre visibile su desktop
        open
        sx={{
          display: { xs: "none", sm: "block" }, // solo desktop
          "& .MuiDrawer-paper": {
            width: drawerWidth, // larghezza desktop
            boxSizing: "border-box",
            borderRight: (theme) => `1px solid ${theme.palette.divider}`, // bordo separatore
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
