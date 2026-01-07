import {
  Box,
  IconButton,
  Typography,
  Drawer,
  AppBar as MuiAppBar,
  Toolbar,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useState } from "react";

function NavBar({}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [{ label: "Home", to: "/" }];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <>
      <MuiAppBar
        position="fixed"
        elevation={0}
        sx={{ backdropFilter: "blur(8px)" }}
      >
        <Toolbar sx={{ justifyContent: "space-between", minHeight: 64 }}>
          {/* Center Links */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 4 }}>
            {navLinks.map(({ label, to }) => (
              <Typography
                key={label}
                component={Link}
                to={to}
                color="primary"
                sx={{
                  textDecoration: "none",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.02em",
                  transition: "opacity 0.2s",
                  "&:hover": { opacity: 0.6 },
                }}
              >
                {label}
              </Typography>
            ))}
          </Box>

          {/* Right Icons */}
        </Toolbar>
      </MuiAppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="top" open={mobileOpen} onClose={handleDrawerToggle}>
        <Box
          onClick={handleDrawerToggle}
          sx={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
            color: "teal",
            backgroundColor: "#121212",
          }}
        >
          {navLinks.map(({ label, to }) => (
            <Typography
              key={label}
              component={Link}
              to={to}
              sx={{
                textDecoration: "none",
                fontSize: "1.6rem",
                fontWeight: 600,
                "&:hover": { opacity: 0.7 },
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>
      </Drawer>
    </>
  );
}

export default NavBar;
