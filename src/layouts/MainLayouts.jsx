// MainLayout.jsx
import { Outlet } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";
import Sidebar from "../components/SideBar";

const drawerWidth = 240;

export default function MainLayout({ isDarkMode, toggleTheme }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        drawerWidth={drawerWidth}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "background.default",
          color: "text.primary",
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
