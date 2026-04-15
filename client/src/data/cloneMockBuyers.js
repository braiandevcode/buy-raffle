import { MOCK_INITIAL_BUYERS } from "../config/appConfig.js";

// FUNCION QUE CLONA EL MOCK INICIAL PARA EVITAR REFERENCIAS COMPARTIDAS
export const cloneMockBuyers = () =>
  MOCK_INITIAL_BUYERS.map((buyer) => {
    // COPIAR Y RETORNAR UN NUEVO OBJETO CON TODOS LOS NUMEROS DEL COMPRADOR
    return { ...buyer, numbers: [...buyer.numbers] };
  });
