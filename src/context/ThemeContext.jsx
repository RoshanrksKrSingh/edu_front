import React, { createContext, useEffect, useMemo, useState } from "react";
import { getMuiTheme } from "../styles/theme";

export const ThemeContext = createContext();

export const ThemeProviderCustom = ({ children }) => {
  const [mode, setMode] = useState(() => {
    const stored = localStorage.getItem("edu_theme_mode");
    return stored || "light";
  });

  useEffect(() => {
    localStorage.setItem("edu_theme_mode", mode);
  }, [mode]);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  const muiTheme = useMemo(() => getMuiTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, muiTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
