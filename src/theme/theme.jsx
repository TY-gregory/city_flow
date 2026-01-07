import { createTheme } from "@mui/material/styles";

//
// 🌞 LIGHT THEME — bianco / blu acqua / grigio chiaro
//
export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#37c8e8", // blu acqua
    },
    secondary: {
      main: "#8cd7e9", // acqua molto chiaro
    },
    background: {
      default: "#ffffff", // bianco pulito
      paper: "#f2f6f8", // grigio chiarissimo con un filo di azzurro
    },
    text: {
      primary: "#000000",
      secondary: "#5f6b73", // grigio freddo
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          boxShadow: "none",
          backdropFilter: "blur(4px)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundImage: "none",
          border: "1px solid rgba(55,200,232,0.15)", // acqua soft
          backdropFilter: "blur(6px)",
        },
      },
    },
  },
});

//
// 🌚 DARK THEME — #121212 / accenti azzurro-ciano / lime soft
//
export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3cdfff", // accento ciano brillante
    },
    secondary: {
      main: "#c3ff68", // lime soft
    },
    background: {
      default: "#121212", // richiesto
      paper: "#121212",
    },
    text: {
      primary: "#d6dfe4", // grigio chiaro freddo
      secondary: "#9aa5ad",
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          boxShadow: "none",
          backdropFilter: "blur(4px)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          border: "1px solid rgba(60,223,255,0.25)", // ciano soft
          backdropFilter: "blur(10px)",
          backgroundImage:
            "linear-gradient(135deg, rgba(60,223,255,0.05), rgba(195,255,104,0.04))",
        },
      },
    },
  },
});
