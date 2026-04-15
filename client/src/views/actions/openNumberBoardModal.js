import { state } from "../../state/appState.js";
import { selectCanUseNumberBoard } from "../../selectors/selectCanUseNumberBoard.js";
import { validateBuyerFullName } from "../../validation/validateBuyerFullName.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";
import { renderApp } from "../renderApp.js";

// FUNCION QUE ABRE EL MODAL DEL TABLERO CON EL BORRADOR ACTUAL
export const openNumberBoardModal = () => {
  if (!selectCanUseNumberBoard()) {
    const validation = validateBuyerFullName();
    publishStatusFeedback({
      statusMessage: validation.message,
      toastMessage: validation.message,
      toastType: "error",
    });
    return;
  }

  state.modalSelectedNumbers = new Set(state.selectedNumbers);
  state.isNumberModalOpen = true;
  renderApp();
};
