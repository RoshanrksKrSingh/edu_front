import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProviderCustom } from "./context/ThemeContext";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/overrides.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <ThemeProviderCustom>
        <App />
      </ThemeProviderCustom>
    </AuthProvider>
  </React.StrictMode>
);
