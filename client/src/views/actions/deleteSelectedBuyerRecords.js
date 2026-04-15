import { persistBuyerList } from "../../data/persistBuyerList.js";
import { state } from "../../state/appState.js";
import { resetFormState } from "../resetFormState.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";
import { resetDeleteSelectionMode } from "./manageDeleteSelectionMode.js";

// FUNCION QUE ELIMINA TODOS LOS REGISTROS MARCADOS EN EL MODO MULTIPLE
export const deleteSelectedBuyerRecords = () => {
  const selectedIds = [...state.selectedBuyerIdsForDelete];

  if (selectedIds.length === 0) {
    publishStatusFeedback({
      toastMessage: "Marque al menos un registro antes de eliminar.",
      toastType: "info",
      shouldRender: false,
    });
    return;
  }

  const selectedBuyers = state.buyers.filter((buyer) => selectedIds.includes(buyer.id));
  const confirmed = globalThis.confirm(
    `Se eliminaran ${selectedBuyers.length} registro(s) seleccionados y sus numeros volveran a estar disponibles.`,
  );

  if (!confirmed) {
    return;
  }

  const selectedIdSet = new Set(selectedIds);
  state.buyers = state.buyers.filter((buyer) => !selectedIdSet.has(buyer.id));

  if (state.editingId && selectedIdSet.has(state.editingId)) {
    resetFormState();
  }

  resetDeleteSelectionMode();
  persistBuyerList();
  publishStatusFeedback({
    statusMessage: `Se eliminaron ${selectedBuyers.length} registro(s) seleccionados.`,
    toastMessage: `Se eliminaron ${selectedBuyers.length} registro(s).`,
    toastType: "success",
  });
};
