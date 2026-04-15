import { state } from "../state/appState.js";
import { $BULK_DELETE_BUTTON, $BULK_DELETE_TOGGLE } from "../config/dom.js";

// FUNCION QUE DEVUELVE SI EL CHECK MAESTRO DEBE VERSE ACTIVO
const isBulkToggleChecked = () =>
  state.isDeleteSelectionMode && state.buyers.length > 0 && state.selectedBuyerIdsForDelete.size > 0;

// FUNCION QUE ACTUALIZA EL ESTADO DEL TOOLBAR DE ELIMINACION
export const renderBulkDeleteControls = () => {
  const hasSelection = state.selectedBuyerIdsForDelete.size > 0;
  const hasBuyers = state.buyers.length > 0;

  $BULK_DELETE_TOGGLE.disabled = !hasBuyers;
  $BULK_DELETE_TOGGLE.checked = isBulkToggleChecked();
  $BULK_DELETE_TOGGLE.indeterminate = false;
  $BULK_DELETE_BUTTON.disabled = !hasSelection;
};
