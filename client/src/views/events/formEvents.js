import { $BUYER_FORM, $BUYER_NAME, $OPEN_NUMBER_MODAL } from "../../config/dom.js";
import { openNumberBoardModal } from "../actions/openNumberBoardModal.js";
import { syncBuyerNameField } from "../handlers/syncBuyerNameField.js";

// FUNCION QUE REGISTRA LOS EVENTOS DEL FORMULARIO
export const registerFormEvents = () => {
  // EVENTO QUE SINCRONIZA EL INPUT DEL NOMBRE CON EL BORRADOR ACTUAL
  $BUYER_NAME.addEventListener("input", syncBuyerNameField);
  $BUYER_NAME.addEventListener("change", syncBuyerNameField);

  // EVENTO QUE EVITA EL SUBMIT NATURAL DEL FORMULARIO
  $BUYER_FORM.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  // EVENTO QUE ABRE EL TABLERO
  $OPEN_NUMBER_MODAL.addEventListener("click", openNumberBoardModal);
};
