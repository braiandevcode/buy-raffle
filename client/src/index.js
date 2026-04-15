// =========================================================
// ARRANQUE DEL FRONTEND MODULAR
// =========================================================
import { state } from "./state/appState.js";
import { $D } from "./config/dom.js";
import { loadStoredBuyers } from "./data/loadStoredBuyers.js";
import { renderApp } from "./views/renderApp.js";
import { registerAppEvents } from "./views/events/registerAppEvents.js";

// FUNCION DE ARRANQUE DEL FRONTEND MOCK
const buildContent = () => {
  state.buyers = loadStoredBuyers();
  registerAppEvents();
  renderApp();
};

$D.addEventListener("DOMContentLoaded", buildContent);
