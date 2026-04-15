import { $VIEW_TABS } from "../../config/dom.js";
import { renderApp } from "../renderApp.js";
import { setCurrentView } from "../setCurrentView.js";

// FUNCION QUE REGISTRA LOS EVENTOS DE NAVEGACION
export const registerNavigationEvents = () => {
  // EVENTO QUE CAMBIA LA VISTA ACTIVA EN MOBILE
  $VIEW_TABS.forEach((tabButton) => {
    tabButton.addEventListener("click", () => {
      setCurrentView(tabButton.dataset.viewTab);
      renderApp();
    });
  });
};
