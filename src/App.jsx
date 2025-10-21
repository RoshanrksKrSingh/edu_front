import React, { useContext } from "react";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import AppRoutes from "./routes/AppRoutes";
import { ThemeContext } from "./context/ThemeContext";

export default function App() {
  const { muiTheme } = useContext(ThemeContext);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}
