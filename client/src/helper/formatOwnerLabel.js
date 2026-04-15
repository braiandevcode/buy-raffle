// FUNCION QUE REDUCE EL NOMBRE PARA MOSTRARLO EN LA CELDA
export const formatOwnerLabel = (fullName) => {
  const [firstName = "", lastName = ""] = fullName.split(" ");
  return [firstName, lastName].filter(Boolean).join(" ").slice(0, 16);
};