import { TOTAL_NUMBERS } from "../config/appConfig.js";
import { state } from "../state/appState.js";
import { $STAT_AVAILABLE, $STAT_BUYERS, $STAT_OCCUPIED } from "../config/dom.js";

// FUNCION QUE RECALCULA LOS TOTALES DEL TABLERO
export const renderStats = () => {
  const occupiedCount = state.buyers.reduce((accumulator, buyer) => accumulator + buyer.numbers.length, 0);

  $STAT_AVAILABLE.textContent = String(TOTAL_NUMBERS - occupiedCount);
  $STAT_OCCUPIED.textContent = String(occupiedCount);
  $STAT_BUYERS.textContent = String(state.buyers.length);
};
