import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./globals.css";
import "./lower.css";
import "./contact.css";
import "./routes.css";
import { applyRouteSeo } from "./seo";

applyRouteSeo(window.location.pathname);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
