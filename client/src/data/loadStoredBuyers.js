import { STORAGE_KEY, TOTAL_NUMBERS } from "../config/appConfig.js";
import { sortNumbers } from "../helper/sortNumbers.js";
import { cloneMockBuyers } from "./cloneMockBuyers.js";

// FUNCION QUE CARGA LOS DATOS MOCK DESDE LOCALSTORAGE O DESDE EL ESTADO INICIAL
export const loadStoredBuyers = () => {
  try {
    // ALMACENAR EN MEMORIA EL NUEVO ITEM DE PERSISTENCIA
    const storedValue = localStorage.getItem(STORAGE_KEY);

    // SI NO EXISTE ITEM EN STORAGE
    if (!storedValue) {
      const initialBuyers = cloneMockBuyers();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialBuyers));
      return initialBuyers;
    }

    const parsedValue = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      throw new Error("Formato de almacenamiento invalido.");
    }

    return parsedValue
      .filter((buyer) => buyer && typeof buyer.fullName === "string" && Array.isArray(buyer.numbers))
      .map((buyer) => ({
        ...buyer,
        numbers: sortNumbers(
          buyer.numbers
            .map((number) => Number(number))
            .filter((number) => Number.isInteger(number) && number >= 0 && number < TOTAL_NUMBERS),
        ),
      }));
  } catch (error) {
    console.error("No fue posible leer el mock local:", error);
    return cloneMockBuyers();
  }
};
