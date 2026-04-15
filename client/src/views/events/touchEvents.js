import { state } from "../../state/appState.js";
import { $BUYER_LIST } from "../../config/dom.js";
import { cancelDeleteSelectionLongPress } from "../actions/cancelDeleteSelectionLongPress.js";
import { startDeleteSelectionLongPress } from "../actions/startDeleteSelectionLongPress.js";

// FUNCION QUE REGISTRA LOS EVENTOS TOUCH DEL LISTADO
export const registerTouchEvents = () => {
  // EVENTO QUE ACTIVA EL MODO ELIMINACION POR TOUCH PROLONGADO
  $BUYER_LIST.addEventListener(
    "touchstart",
    (event) => {
      const buyerCard = event.target.closest("[data-buyer-id]");

      if (!buyerCard || state.isDeleteSelectionMode || event.target.closest("button, .record-check")) {
        return;
      }

      startDeleteSelectionLongPress(buyerCard.dataset.buyerId);
    },
    { passive: true },
  );

  // EVENTOS QUE CANCELAN EL TOUCH PROLONGADO
  $BUYER_LIST.addEventListener("touchend", cancelDeleteSelectionLongPress, { passive: true });
  $BUYER_LIST.addEventListener("touchcancel", cancelDeleteSelectionLongPress, { passive: true });
  $BUYER_LIST.addEventListener("touchmove", cancelDeleteSelectionLongPress, { passive: true });
};
