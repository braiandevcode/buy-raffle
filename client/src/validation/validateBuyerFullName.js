import { state } from "../state/appState.js";

// FUNCION QUE VALIDA EL NOMBRE COMPLETO DEL COMPRADOR
export const validateBuyerFullName = (rawValue = state.draftName) => {
  const normalizedValue = rawValue.trim().replace(/\s+/g, " ");

  if (!normalizedValue) {
    return {
      isValid: false,
      normalizedValue,
      message: "Ingrese el nombre completo del comprador.",
    };
  }

  if (/\d/.test(normalizedValue)) {
    return {
      isValid: false,
      normalizedValue,
      message: "El nombre no puede incluir numeros.",
    };
  }

  if (!/^[\p{L}\s'-]+$/u.test(normalizedValue)) {
    return {
      isValid: false,
      normalizedValue,
      message: "Use solo letras, espacios, apostrofes o guiones.",
    };
  }

  const lettersCount = normalizedValue.match(/\p{L}/gu)?.length ?? 0;

  if (lettersCount < 3) {
    return {
      isValid: false,
      normalizedValue,
      message: "El nombre debe tener al menos 3 letras.",
    };
  }

  return {
    isValid: true,
    normalizedValue,
    message: "",
  };
};
