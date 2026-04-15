// FUNCION QUE DEVUELVE EL TEXTO DE FECHA AMIGABLE
export const formatDate = (isoDate) =>
  new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(isoDate));
