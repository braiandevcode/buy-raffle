import { $GRID } from "../../config/dom.js";
import { toggleDraftNumber } from "../handlers/toggleDraftNumber.js";

// FUNCION QUE REGISTRA LOS EVENTOS DEL TABLERO
export const registerGridEvents = () => {
  // EVENTO QUE MANEJA LOS CLICS DEL TABLERO DE NUMEROS
  $GRID.addEventListener("click", (event) => {
    const target = event.target.closest(".cell");

    if (!target || !target.dataset.number) {
      return;
    }

    toggleDraftNumber(Number(target.dataset.number));
  });
};
