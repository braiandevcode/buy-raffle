import { renderApp } from "../renderApp.js";
import { resetFormState } from "../resetFormState.js";
import { setCurrentView } from "../setCurrentView.js";
import { resetDeleteSelectionMode } from "./manageDeleteSelectionMode.js";

// FUNCION QUE CIERRA EL MODAL Y LIMPIA EL BORRADOR ACTUAL
export const closeNumberBoardModal = () => {
  resetFormState();
  resetDeleteSelectionMode();
  setCurrentView("buy");
  renderApp();
};
