import { $D } from "../config/dom.js";
import { formatFileStamp } from "../helper/formatFileStamp.js";
import { getBoardBlob } from "./getBoardBlob.js";
import { showToast } from "./feedback/showToast.js";

// FUNCION QUE DESCARGA LA IMAGEN DEL TABLERO ACTUAL
export const downloadBoardImage = async () => {
  try {
    const blob = await getBoardBlob();
    const url = URL.createObjectURL(blob);
    const link = $D.createElement("a");

    link.href = url;
    link.download = `tablero-sorteo-${formatFileStamp()}.png`;
    link.click();

    URL.revokeObjectURL(url);
    showToast("Se descargo la imagen actualizada del tablero.", "success");
  } catch (error) {
    console.error(error);
    showToast("No fue posible generar la imagen del tablero.", "error");
  }
};
