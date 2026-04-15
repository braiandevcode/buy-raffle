import { state } from "../state/appState.js";
import { $D, $GRID, $NUMBER_MODAL } from "../config/dom.js";
import { selectCanUseNumberBoard } from "../selectors/selectCanUseNumberBoard.js";

// FUNCION QUE ACTUALIZA EL ESTADO VISUAL DEL MODAL
export const renderModalState = () => {
  const isOpen = state.isNumberModalOpen;

  $NUMBER_MODAL.classList.toggle("is-hidden", !isOpen);
  $GRID.classList.toggle("is-locked", !selectCanUseNumberBoard());
  $D.body.style.overflow = isOpen ? "hidden" : "";
};
