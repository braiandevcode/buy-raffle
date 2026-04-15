import { $CANCEL_NUMBER_MODAL, $CLOSE_NUMBER_MODAL, $CONFIRM_NUMBER_MODAL, $NUMBER_MODAL } from "../../config/dom.js";
import { closeNumberBoardModal } from "../actions/closeNumberBoardModal.js";
import { confirmNumberBoardSelection } from "../actions/confirmNumberBoardSelection.js";

// FUNCION QUE REGISTRA LOS EVENTOS DEL MODAL
export const registerModalEvents = () => {
  // EVENTOS DE CIERRE DEL MODAL
  $CLOSE_NUMBER_MODAL.addEventListener("click", closeNumberBoardModal);
  $CANCEL_NUMBER_MODAL.addEventListener("click", closeNumberBoardModal);

  // EVENTO QUE CONFIRMA EL TABLERO DESDE EL MODAL
  $CONFIRM_NUMBER_MODAL.addEventListener("click", confirmNumberBoardSelection);

  // EVENTO QUE CIERRA EL MODAL AL TOCAR EL FONDO
  $NUMBER_MODAL.addEventListener("click", (event) => {
    if (event.target === $NUMBER_MODAL) {
      closeNumberBoardModal();
    }
  });
};
