import { createTheme } from "@mui/material/styles";

const ink = "#17233B";
const heading = { fontFamily: "var(--font-heading), Arial, sans-serif", fontWeight: 800 };

export function getTheme(mode = "light") {
  const dark = mode === "dark";
  const contrastText = dark ? ink : "#FFFFFF";
  const primary = dark ? "#8FAAF0" : "#2F5DD0";
  const divider = dark ? "#414A61" : "#DCE1EA";
  return createTheme({
    palette: {
      mode,
      primary: { main: primary, contrastText },
      secondary: { main: "#F2C14E", contrastText: ink },
      success: { main: dark ? "#5CC794" : "#1F8A5B", contrastText }, // found
      warning: { main: dark ? "#F08A74" : "#C4432B", contrastText }, // lost
      // dark default stays #202124: e2e asserts it
      background: { default: dark ? "#202124" : "#F5F7FA", paper: dark ? "#273149" : "#FFFFFF" },
      text: { primary: dark ? "#F3F4F6" : ink, secondary: dark ? "#B4BACA" : "#55607A" },
      divider,
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: "var(--font-body), Arial, sans-serif",
      h1: heading, h2: heading, h3: heading, h4: heading, h5: heading, h6: heading,
      button: { textTransform: "none", fontWeight: 700 },
      overline: { textTransform: "none", letterSpacing: 0, fontWeight: 700 },
    },
    components: {
      MuiCssBaseline: { styleOverrides: { "*:focus-visible": { outline: `3px solid ${primary}`, outlineOffset: 2 }, "@media (prefers-reduced-motion: reduce)": { "*, *::before, *::after": { animationDuration: "0.01ms !important", animationIterationCount: "1 !important", transitionDuration: "0.01ms !important", scrollBehavior: "auto !important" } } } },
      MuiButton: { styleOverrides: { root: { boxShadow: "none" } } },
      MuiCard: { styleOverrides: { root: { border: "1px solid", borderColor: divider, boxShadow: "none" } } },
      MuiTextField: { defaultProps: { variant: "outlined", size: "small" } },
      MuiAppBar: { styleOverrides: { root: { backgroundImage: "none" } } },
      MuiDrawer: { styleOverrides: { paper: { backgroundImage: "none" } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    },
  });
}
