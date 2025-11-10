import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#A5B68D",  // sage green
      light: "#C7D3AE",
      dark: "#8EA172"
    },
    secondary: {
      main: "#E4A6A1",  // blush pink
      light: "#F5C7C4",
      dark: "#C77E78"
    },
    background: {
      default: "#F8F6F1",  // cream background
      paper: "#FFFFFF"
    },
    text: {
      primary: "#2E2B25",
      secondary: "#726E66"
    },
  },
  typography: {
    fontFamily: "'Poppins', 'Inter', sans-serif",
    h4: {
      fontWeight: 700,
      color: "#2E2B25"
    },
    h6: {
      fontWeight: 600,
      color: "#3E3A34"
    },
    button: {
      textTransform: "none",
      fontWeight: 600
    }
  },
  shape: { borderRadius: 14 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          background: "rgba(255, 255, 255, 0.8)",
          border: "1px solid rgba(200, 190, 170, 0.3)",
          boxShadow: "0 6px 20px rgba(150, 140, 120, 0.15)",
          backdropFilter: "blur(10px)"
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(200, 190, 170, 0.3)",
          boxShadow: "none"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '8px 20px',
          fontWeight: 600
        },
        contained: {
          boxShadow: '0 4px 12px rgba(165,182,141,0.3)',
          '&:hover': {
            boxShadow: '0 6px 18px rgba(165,182,141,0.4)'
          }
        }
      }
    }
  }
});

export default theme;
