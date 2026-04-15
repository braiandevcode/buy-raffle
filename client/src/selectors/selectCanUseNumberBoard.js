import { validateBuyerFullName } from "../validation/validateBuyerFullName.js";

// FUNCION QUE DETERMINA SI EL FORMULARIO YA PUEDE HABILITAR LA GRILLA
export const selectCanUseNumberBoard = () => validateBuyerFullName().isValid;
