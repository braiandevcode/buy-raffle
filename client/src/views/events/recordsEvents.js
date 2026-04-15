import { state } from "../../state/appState.js";
import { $BULK_DELETE_BUTTON, $BULK_DELETE_TOGGLE, $BUYER_LIST } from "../../config/dom.js";
import { deleteSelectedBuyerRecords } from "../actions/deleteSelectedBuyerRecords.js";
import { enableDeleteSelectionMode, resetDeleteSelectionMode, toggleBuyerDeleteSelection } from "../actions/manageDeleteSelectionMode.js";
import { startBuyerEdit } from "../actions/startBuyerEdit.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";

// FUNCION QUE REGISTRA LOS EVENTOS DEL LISTADO
export const registerRecordsEvents = () => {
  // EVENTO DELEGADO PARA EDITAR O MARCAR REGISTROS DESDE EL LISTADO
  $BUYER_LIST.addEventListener("click", (event) => {
    if (event.target.closest(".record-check")) {
      return;
    }

    const actionButton = event.target.closest("[data-action]");

    if (actionButton) {
      const { action, buyerId } = actionButton.dataset;

      if (action === "edit") {
        if (state.isDeleteSelectionMode) {
          publishStatusFeedback({
            toastMessage: "Desactive la eliminacion para volver a editar un registro.",
            toastType: "info",
            shouldRender: false,
          });
          return;
        }

        startBuyerEdit(buyerId);
      }

      return;
    }

    const buyerCard = event.target.closest("[data-buyer-id]");

    if (!buyerCard || !state.isDeleteSelectionMode) {
      return;
    }

    toggleBuyerDeleteSelection(buyerCard.dataset.buyerId);
  });

  // EVENTO DE CAMBIO DE CHECKBOXES DEL LISTADO
  $BUYER_LIST.addEventListener("change", (event) => {
    const deleteInput = event.target.closest('[data-action="toggle-delete-selection"]');

    if (!deleteInput) {
      return;
    }

    toggleBuyerDeleteSelection(deleteInput.dataset.buyerId);
  });

  // EVENTO QUE ACTIVA O DESACTIVA LA SELECCION MASIVA
  $BULK_DELETE_TOGGLE.addEventListener("change", (event) => {
    if (event.target.checked) {
      enableDeleteSelectionMode(state.buyers.map((buyer) => buyer.id));
      publishStatusFeedback({
        statusMessage: "Modo eliminacion activo. Desmarque los registros que no quiera borrar.",
        toastMessage: "Modo eliminacion activo. Desmarque los registros que no quiera borrar.",
        toastType: "info",
      });
    } else {
      resetDeleteSelectionMode();
      publishStatusFeedback({
        statusMessage: "Modo eliminacion desactivado.",
        toastMessage: "Modo eliminacion desactivado.",
        toastType: "info",
      });
    }
  });

  // EVENTO QUE ELIMINA LOS REGISTROS MARCADOS
  $BULK_DELETE_BUTTON.addEventListener("click", deleteSelectedBuyerRecords);
};
