import { INITIAL_STATUS_MESSAGE } from "../config/appConfig.js";
import { state } from "../state/appState.js";
import { $BUYER_FORM } from "../config/dom.js";

// FUNCION QUE RESETEA EL FORMULARIO Y SU SELECCION
export const resetFormState = () => {
  state.draftName = "";
  state.editingId = null;
  state.selectedNumbers = new Set();
  state.modalSelectedNumbers = new Set();
  state.isNumberModalOpen = false;
  state.statusMessage = INITIAL_STATUS_MESSAGE;
  $BUYER_FORM.reset();
};
