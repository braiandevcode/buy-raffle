import { formatFileStamp } from "../helper/formatFileStamp.js";
import { getBoardBlob } from "./getBoardBlob.js";

// FUNCION QUE PREPARA UN ARCHIVO PARA EL COMPARTIDO NATIVO
export const getBoardFile = async () => {
  const blob = await getBoardBlob();
  return new File([blob], `tablero-sorteo-${formatFileStamp()}.png`, { type: "image/png" });
};
