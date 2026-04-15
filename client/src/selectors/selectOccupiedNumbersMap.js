import { state } from "../state/appState.js";

// FUNCION QUE ARMA EL MAPA DE NUMEROS OCUPADOS POR OTROS COMPRADORES
export const selectOccupiedNumbersMap = (excludedBuyerId = null) => {
  const occupiedMap = new Map();

  state.buyers.forEach((buyer) => {
    if (buyer.id === excludedBuyerId) {
      return;
    }

    buyer.numbers.forEach((number) => {
      occupiedMap.set(number, buyer);
    });
  });

  return occupiedMap;
};
