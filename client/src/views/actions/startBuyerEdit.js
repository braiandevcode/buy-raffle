import { $BUYER_NAME } from "../../config/dom.js";
import { state } from "../../state/appState.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";
import { setCurrentView } from "../setCurrentView.js";
import { resetDeleteSelectionMode } from "./manageDeleteSelectionMode.js";

// FUNCION QUE CARGA UN REGISTRO EXISTENTE EN MODO EDICION
export const startBuyerEdit = (buyerId) => {
  const buyer = state.buyers.find((item) => item.id === buyerId);

  if (!buyer) {
    return;
  }

  resetDeleteSelectionMode();
  state.editingId = buyer.id;
  state.draftName = buyer.fullName;
  state.selectedNumbers = new Set(buyer.numbers);
  setCurrentView("buy");
  $BUYER_NAME.value = buyer.fullName;
  publishStatusFeedback({
    statusMessage: `Editando el registro de ${buyer.fullName}. Puede asignar o liberar numeros antes de actualizar.`,
    toastMessage: `Ahora esta editando el registro de ${buyer.fullName}.`,
    toastType: "info",
  });
  $BUYER_NAME.focus();
};
