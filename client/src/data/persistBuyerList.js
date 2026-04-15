import { INITIAL_STATUS_MESSAGE, STORAGE_KEY } from "../config/appConfig.js";
import { state } from "../state/appState.js";

// FUNCION QUE GUARDA LOS DATOS MOCK EN LOCALSTORAGE
export const persistBuyerList = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.buyers));
  } catch (error) {
    console.error("No fue posible guardar el mock local:", error);
    state.statusMessage = INITIAL_STATUS_MESSAGE;
  }
};
