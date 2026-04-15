import { $D, $TOAST_STACK } from "../../config/dom.js";
import { state } from "../../state/appState.js";

// FUNCION QUE MUESTRA UNA NOTIFICACION BREVE Y CLARA
export const showToast = (message, type = "info") => {
  if (!$TOAST_STACK) {
    return;
  }

  $TOAST_STACK.innerHTML = "";

  if (state.toastTimeoutId) {
    clearTimeout(state.toastTimeoutId);
  }

  const toast = $D.createElement("article");
  const label = $D.createElement("span");
  const body = $D.createElement("p");

  toast.className = `toast toast--${type}`;
  label.className = "toast__label";
  body.className = "toast__message";

  label.textContent = type === "success" ? "Accion completada" : type === "error" ? "Revise este punto" : "Aviso";
  body.textContent = message;

  toast.append(label, body);
  $TOAST_STACK.appendChild(toast);

  state.toastTimeoutId = setTimeout(() => {
    $TOAST_STACK.innerHTML = "";
    state.toastTimeoutId = null;
  }, 3200);
};
