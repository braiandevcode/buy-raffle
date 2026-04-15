import { state } from "../../state/appState.js";
import { publishStatusFeedback } from "../feedback/publishStatusFeedback.js";
import { enableDeleteSelectionMode } from "./manageDeleteSelectionMode.js";

// FUNCION QUE ACTIVA EL MODO DE ELIMINACION POR TOUCH PROLONGADO EN MOVIL
export const startDeleteSelectionLongPress = (buyerId) => {
  state.longPressTimeoutId = setTimeout(() => {
    enableDeleteSelectionMode([buyerId]);
    publishStatusFeedback({
      statusMessage: "Modo eliminacion activo. Puede marcar los registros que desee eliminar.",
      toastMessage: "Modo de eliminacion activado. Puede marcar mas registros si lo desea.",
      toastType: "info",
    });
    state.longPressTimeoutId = null;
  }, 550);
};
