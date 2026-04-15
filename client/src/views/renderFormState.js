import { state } from "../state/appState.js";
import { $FORM_COPY, $FORM_TITLE, $MODAL_COPY, $PRIMARY_ACTIONS, $STATUS_MESSAGE, $SUBMIT_BUTTON } from "../config/dom.js";
import { validateBuyerFullName } from "../validation/validateBuyerFullName.js";
import { renderPrimaryButtonLabels } from "./renderPrimaryButtonLabels.js";

// FUNCION QUE REFRESCA LOS TEXTOS DEL FORMULARIO SEGUN EL MODO ACTUAL
export const renderFormState = () => {
  const isEditing = Boolean(state.editingId);
  const hasValidName = validateBuyerFullName().isValid;

  $FORM_TITLE.textContent = isEditing ? "Editar registro del comprador" : "Registrar comprador";
  $FORM_COPY.textContent = isEditing
    ? "Corrija el nombre si hace falta y abra el tablero para actualizar los numeros."
    : "Ingrese un nombre valido y abra el tablero para elegir los numeros del comprador.";
  renderPrimaryButtonLabels(isEditing);
  $PRIMARY_ACTIONS.classList.remove("is-hidden");
  $SUBMIT_BUTTON.disabled = !hasValidName;
  $STATUS_MESSAGE.textContent = state.statusMessage;
  $MODAL_COPY.textContent = isEditing
    ? `Revise los numeros de ${state.draftName.trim() || "este comprador"} y confirme para actualizar el registro.`
    : `Elija los numeros para ${state.draftName.trim() || "este comprador"} y confirme para guardar el registro.`;
};
