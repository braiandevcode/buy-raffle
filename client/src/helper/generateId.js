// FUNCION QUE GENERA UN ID PARA LOS REGISTROS MOCK
export const generateId = () => {
  if (crypto?.randomUUID) {
    return crypto.randomUUID();
  }

  return `mock-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};