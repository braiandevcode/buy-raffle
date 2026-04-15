import { state } from "../../state/appState.js";
import { validateBuyerFullName } from "../../validation/validateBuyerFullName.js";
import { renderApp } from "../renderApp.js";

// FUNCION QUE SINCRONIZA EL INPUT DEL NOMBRE CON EL BORRADOR ACTUAL
export const syncBuyerNameField = (event) => {
  state.draftName = event.target.value;
  const validation = validateBuyerFullName(state.draftName);

  if (!state.draftName.trim()) {
    state.statusMessage = "Complete el nombre del comprador para habilitar la seleccion de numeros.";
  } else if (!validation.isValid) {
    state.statusMessage = validation.message;
  } else if (state.selectedNumbers.size === 0) {
    state.statusMessage = "Nombre valido. Ahora puede abrir el tablero para seleccionar numeros.";
  } else {
    state.statusMessage = `${state.selectedNumbers.size} numero(s) listos para guardar en este registro.`;
  }

  renderApp();
};
