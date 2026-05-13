"use client";

import { createTheme } from "@mui/material/styles";

// Flyer-derived palette
export const colors = {
  cream: "#FCE6CF",
  creamSoft: "#FBE0C4",
  magenta: "#A4156D",
  magentaDeep: "#7A0E51",
  magentaSoft: "#C7378E",
  ink: "#2A0A1C",
  white: "#FFFFFF",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.magenta, dark: colors.magentaDeep, contrastText: "#fff" },
    secondary: { main: colors.cream, contrastText: colors.magenta },
    background: { default: colors.cream, paper: colors.creamSoft },
    text: { primary: colors.ink, secondary: colors.magentaDeep },
  },
  typography: {
    fontFamily: "var(--font-body), -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontFamily: "var(--font-display), Impact, sans-serif",
      fontWeight: 900,
      letterSpacing: "-0.02em",
      lineHeight: 0.95,
    },
    h2: {
      fontFamily: "var(--font-display), Impact, sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: "var(--font-display), Impact, sans-serif",
      fontWeight: 700,
    },
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 18 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 28, paddingBlock: 14, fontSize: "1rem" },
        containedPrimary: {
          boxShadow: "0 10px 30px -10px rgba(164,21,109,0.6)",
          "&:hover": { boxShadow: "0 12px 36px -8px rgba(164,21,109,0.7)" },
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});

export default theme;
