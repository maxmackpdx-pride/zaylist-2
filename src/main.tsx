import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./tokens.css";
import "./components/art.css";
import "./components/user-avatar.css";
import App from "./App";
import WheelPage from "./wheel/WheelPage";
import { StoreProvider } from "./store";

// Phase 3 port route: the gel wheel + drawer at /demo/wheel — unlinked,
// no flag (docs/wheel-spec.md). The main shell (and its old drawer) is
// untouched; this is the rollback-safe landing for the new drawer.
const isWheelRoute = window.location.pathname.replace(/\/+$/, "").endsWith("/demo/wheel");

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StoreProvider>
      {isWheelRoute ? <WheelPage /> : <App />}
    </StoreProvider>
  </React.StrictMode>
);

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL+"sw.js", {scope:import.meta.env.BASE_URL}).catch(()=>{});
  });
}
