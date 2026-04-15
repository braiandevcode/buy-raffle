import { state } from "../../state/appState.js";
import { selectCanUseNumberBoard } from "../../selectors/selectCanUseNumberBoard.js";
import { formatNumber } from "../../helper/formatNumber.js";
import { selectOccupiedNumbersMap } from "../../selectors/selectOccupiedNumbersMap.js";
import { renderApp } from "../renderApp.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";

// FUNCION QUE ALTERNA UNA CELDA DISPONIBLE DENTRO DEL BORRADOR ACTUAL
export const toggleDraftNumber = (number) => {
  if (!selectCanUseNumberBoard()) {
    publishStatusFeedback({
      statusMessage: "Primero complete el nombre del comprador para habilitar el tablero.",
      toastMessage: "Primero complete el nombre del comprador.",
      toastType: "error",
    });
    return;
  }

  const occupiedMap = selectOccupiedNumbersMap(state.editingId);

  if (occupiedMap.has(number)) {
    publishStatusFeedback({
      statusMessage: `${formatNumber(number)} ya fue asignado a ${occupiedMap.get(number).fullName}.`,
      toastMessage: `${formatNumber(number)} ya esta asignado a otro comprador.`,
      toastType: "error",
    });
    return;
  }

  const activeSelection = state.isNumberModalOpen ? state.modalSelectedNumbers : state.selectedNumbers;

  if (activeSelection.has(number)) {
    activeSelection.delete(number);
    state.statusMessage = `Numero ${formatNumber(number)} quitado del tablero actual.`;
  } else {
    activeSelection.add(number);
    state.statusMessage = `Numero ${formatNumber(number)} listo para asignar a ${state.draftName.trim()}.`;
  }

  renderApp();
};
