import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/montserrat";
import "./styles/global.css";
import App from "./App";

// Reveal animations only hide content once JS is confirmed running.
document.documentElement.classList.add("js");

const root = document.getElementById("root");
if (!root) throw new Error("#root not found");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
