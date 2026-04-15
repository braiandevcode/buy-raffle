import { persistBuyerList } from "../data/persistBuyerList.js";
import { formatNumber } from "../helper/formatNumber.js";
import { generateId } from "../helper/generateId.js";
import { sortNumbers } from "../helper/sortNumbers.js";
import { selectOccupiedNumbersMap } from "../selectors/selectOccupiedNumbersMap.js";
import { state } from "../state/appState.js";
import { validateBuyerFullName } from "../validation/validateBuyerFullName.js";
import { resetFormState } from "../views/resetFormState.js";
import { setCurrentView } from "../views/setCurrentView.js";
import { publishStatusFeedback } from "../views/feedback/publishStatusFeedback.js";

// FUNCION QUE VALIDA Y GUARDA EL ALTA O ACTUALIZACION DEL REGISTRO
export const saveBuyerRecord = (numbersToSave = [...state.selectedNumbers]) => {
  const { isValid, normalizedValue, message } = validateBuyerFullName();
  const normalizedName = normalizedValue;
  const selectedNumbers = sortNumbers([...numbersToSave]);
  const occupiedMap = selectOccupiedNumbersMap(state.editingId);

  if (!isValid) {
    publishStatusFeedback({
      statusMessage: message,
      toastMessage: message,
      toastType: "error",
    });
    return;
  }

  if (selectedNumbers.length === 0) {
    publishStatusFeedback({
      statusMessage: "Seleccione al menos un numero antes de guardar el registro.",
      toastMessage: "Seleccione al menos un numero antes de guardar.",
      toastType: "error",
    });
    return;
  }

  const conflictingNumber = selectedNumbers.find((number) => occupiedMap.has(number));

  if (typeof conflictingNumber === "number") {
    publishStatusFeedback({
      statusMessage: `El numero ${formatNumber(conflictingNumber)} ya esta asignado a otro comprador.`,
      toastMessage: `El numero ${formatNumber(conflictingNumber)} ya esta asignado.`,
      toastType: "error",
    });
    return;
  }

  const now = new Date().toISOString();

  if (state.editingId) {
    state.buyers = state.buyers.map((buyer) =>
      buyer.id === state.editingId
        ? {
            ...buyer,
            fullName: normalizedName,
            numbers: selectedNumbers,
            updatedAt: now,
          }
        : buyer,
    );
  } else {
    state.buyers = [
      {
        id: generateId(),
        fullName: normalizedName,
        numbers: selectedNumbers,
        createdAt: now,
        updatedAt: now,
      },
      ...state.buyers,
    ];
  }

  persistBuyerList();
  resetFormState();
  setCurrentView("buy");
  publishStatusFeedback({
    statusMessage: `El registro de ${normalizedName} fue guardado correctamente.`,
    toastMessage: `El registro de ${normalizedName} fue guardado correctamente.`,
    toastType: "success",
  });
  return true;
};
