import { $SUBMIT_BUTTON } from "../config/dom.js";

// FUNCION QUE DEFINE LOS ICONOS Y TEXTOS DE LOS BOTONES PRINCIPALES
export const renderPrimaryButtonLabels = (isEditing) => {
  $SUBMIT_BUTTON.innerHTML = isEditing
    ? '<span class="icon-label"><i class="bi bi-pencil-square" aria-hidden="true"></i><span>Editar numeros</span></span>'
    : '<span class="icon-label"><i class="bi bi-grid-3x3-gap-fill" aria-hidden="true"></i><span>Abrir tablero</span></span>';
};
