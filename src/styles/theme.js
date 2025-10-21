import { createTheme } from "@mui/material/styles";

const primaryBlue = "#2563EB"; // blue-600
const purple = "#7C3AED"; // purple-600
const gray900 = "#111827";
const gray100 = "#F3F4F6";
const white = "#FFFFFF";

export const getMuiTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: primaryBlue,
      },
      secondary: {
        main: purple,
      },
      background: {
        default: mode === "dark" ? gray900 : white,
        paper: mode === "dark" ? "#0b1220" : white,
      },
      text: {
        primary: mode === "dark" ? white : gray900,
      },
    },
    typography: {
      fontFamily: "Inter, Roboto, Arial",
    },
    components: {
      MuiAppBar: { defaultProps: { elevation: 0 } },
    },
  });
