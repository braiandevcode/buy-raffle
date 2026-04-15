import { state } from "../../state/appState.js";

// FUNCION QUE CORTA EL TOUCH PROLONGADO SI EL USUARIO NO COMPLETA EL GESTO
export const cancelDeleteSelectionLongPress = () => {
  if (state.longPressTimeoutId) {
    clearTimeout(state.longPressTimeoutId);
    state.longPressTimeoutId = null;
  }
};
