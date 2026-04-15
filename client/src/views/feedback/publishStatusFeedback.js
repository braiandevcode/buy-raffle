import { state } from "../../state/appState.js";
import { renderApp } from "../renderApp.js";
import { showToast } from "./showToast.js";

// FUNCION QUE CENTRALIZA MENSAJES DE ESTADO, TOASTS Y RE-RENDERIZADO
export const publishStatusFeedback = ({
  statusMessage,
  toastMessage = "",
  toastType = "info",
  shouldRender = true,
} = {}) => {
  if (typeof statusMessage === "string") {
    state.statusMessage = statusMessage;
  }

  if (toastMessage) {
    showToast(toastMessage, toastType);
  }

  if (shouldRender) {
    renderApp();
  }
};
