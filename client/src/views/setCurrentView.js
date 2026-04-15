import { state } from "../state/appState.js";

// FUNCION QUE CAMBIA ENTRE LA VISTA DE COMPRA Y LA DE REGISTROS
export const setCurrentView = (viewName) => {
  state.currentView = viewName;
};
