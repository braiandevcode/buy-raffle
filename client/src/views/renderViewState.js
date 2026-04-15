import { state } from "../state/appState.js";
import { $VIEW_PANELS, $VIEW_TABS } from "../config/dom.js";

// FUNCION QUE SINCRONIZA LOS TABS Y PANELES SEGUN LA VISTA ACTIVA
export const renderViewState = () => {
  $VIEW_TABS.forEach((tabButton) => {
    const isActive = tabButton.dataset.viewTab === state.currentView;
    tabButton.classList.toggle("is-active", isActive);
    tabButton.setAttribute("aria-pressed", String(isActive));
  });

  $VIEW_PANELS.forEach((panel) => {
    const isActive = panel.dataset.viewPanel === state.currentView;
    panel.classList.toggle("is-active", isActive);
  });
};
