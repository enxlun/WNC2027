import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/montserrat";
import "../styles/global.css";
import "./invite.css";
import { Invite } from "./Invite";

document.documentElement.classList.add("js");

const root = document.getElementById("root");
if (!root) throw new Error("#root not found");
createRoot(root).render(
  <StrictMode>
    <Invite />
  </StrictMode>,
);
