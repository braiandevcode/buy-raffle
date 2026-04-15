import { state } from "../../state/appState.js";
import { renderApp } from "../renderApp.js";

// FUNCION QUE ACTIVA EL MODO DE ELIMINACION Y DEFINE LOS REGISTROS MARCADOS
export const enableDeleteSelectionMode = (selectedIds = []) => {
  if (selectedIds.length === 0) {
    resetDeleteSelectionMode({ shouldRender: false });
    return;
  }

  state.isDeleteSelectionMode = true;
  state.selectedBuyerIdsForDelete = new Set(selectedIds);
};

// FUNCION QUE RESETEA EL MODO DE ELIMINACION MULTIPLE
export const resetDeleteSelectionMode = ({ shouldRender = false } = {}) => {
  state.isDeleteSelectionMode = false;
  state.selectedBuyerIdsForDelete = new Set();

  if (shouldRender) {
    renderApp();
  }
};

// FUNCION QUE MARCA O DESMARCA UN REGISTRO DENTRO DEL MODO DE ELIMINACION
export const toggleBuyerDeleteSelection = (buyerId) => {
  if (!state.isDeleteSelectionMode) {
    return;
  }

  if (state.selectedBuyerIdsForDelete.has(buyerId)) {
    state.selectedBuyerIdsForDelete.delete(buyerId);
  } else {
    state.selectedBuyerIdsForDelete.add(buyerId);
  }

  if (state.selectedBuyerIdsForDelete.size === 0) {
    resetDeleteSelectionMode({ shouldRender: false });
  }

  renderApp();
};
