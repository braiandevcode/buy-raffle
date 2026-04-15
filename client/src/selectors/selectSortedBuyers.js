import { state } from "../state/appState.js";

// FUNCION QUE ORDENA LOS REGISTROS PARA MOSTRAR LOS MAS RECIENTES ARRIBA
export const selectSortedBuyers = () =>
  [...state.buyers].sort((buyerA, buyerB) => new Date(buyerB.updatedAt) - new Date(buyerA.updatedAt));
