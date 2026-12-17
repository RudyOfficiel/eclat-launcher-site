import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "../styles/globals.css";
import { StatsPage } from "./StatsPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StatsPage />
  </React.StrictMode>,
);
