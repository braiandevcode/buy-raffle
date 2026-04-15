import { state } from "../state/appState.js";
import { $BUYER_NAME, $BUYER_NAME_FEEDBACK, $BUYER_NAME_FIELD } from "../config/dom.js";
import { validateBuyerFullName } from "../validation/validateBuyerFullName.js";

// FUNCION QUE RENDERIZA LA AYUDA DE VALIDACION DEL CAMPO NOMBRE
export const renderBuyerNameFeedback = () => {
  const { isValid, message } = validateBuyerFullName();
  const shouldShowError = state.draftName.trim().length > 0 && !isValid;

  $BUYER_NAME.setAttribute("aria-invalid", String(shouldShowError));
  $BUYER_NAME_FIELD.classList.toggle("field--invalid", shouldShowError);
  $BUYER_NAME_FEEDBACK.textContent = shouldShowError ? message : "";
  $BUYER_NAME_FEEDBACK.classList.toggle("field__feedback--error", shouldShowError);
};
