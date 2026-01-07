import { useMemo, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { tickTransportData } from "./redux/transportSlice";
import { tick } from "./redux/eventSlice";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { lightTheme, darkTheme } from "./theme/theme";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Dash_Board from "./pages/Dash_Board";
import MainLayout from "./layouts/MainLayouts";
import Trans_Port from "./pages/Trans_Port";
import Even_ts from "./pages/Even_ts";
import Settin_gs from "./pages/Settin_gs";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const dispatch = useDispatch();

  const theme = useMemo(
    () => (isDarkMode ? darkTheme : lightTheme),
    [isDarkMode]
  );

  useEffect(() => {
    // primo tick immediato (opzionale ma consigliato)
    dispatch(tickTransportData());
    dispatch(tick());

    const interval = setInterval(() => {
      dispatch(tickTransportData());
      dispatch(tick());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            element={
              <MainLayout isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            }
          >
            <Route path="/" element={<Dash_Board />} />
            <Route path="/transport" element={<Trans_Port />} />
            <Route path="/events" element={<Even_ts />} />
            <Route path="/settings" element={<Settin_gs />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
