import { saveBuyerRecord } from "../../services/saveBuyerRecord.js";
import { selectCanUseNumberBoard } from "../../selectors/selectCanUseNumberBoard.js";
import { state } from "../../state/appState.js";
import { validateBuyerFullName } from "../../validation/validateBuyerFullName.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";
import { renderApp } from "../renderApp.js";

// FUNCION QUE CONFIRMA LOS NUMEROS DEL MODAL Y RECIEN AHI GUARDA EL REGISTRO
export const confirmNumberBoardSelection = () => {
  if (!state.isNumberModalOpen) {
    publishStatusFeedback({
      toastMessage: "Primero debe abrir el tablero para confirmar la seleccion.",
      toastType: "error",
      shouldRender: false,
    });
    return;
  }

  const validation = validateBuyerFullName();

  if (!selectCanUseNumberBoard()) {
    publishStatusFeedback({
      statusMessage: validation.message,
      toastMessage: validation.message,
      toastType: "error",
      shouldRender: false,
    });
    return;
  }

  state.selectedNumbers = new Set(state.modalSelectedNumbers);
  const didSave = saveBuyerRecord([...state.modalSelectedNumbers]);

  if (!didSave) {
    state.isNumberModalOpen = true;
    renderApp();
  }
};
