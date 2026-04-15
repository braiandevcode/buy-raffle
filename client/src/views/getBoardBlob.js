import { createBoardCanvas } from "./createBoardCanvas.js";

// FUNCION QUE CONVIERTE EL CANVAS EN BLOB PNG
export const getBoardBlob = () =>
  new Promise((resolve, reject) => {
    const canvas = createBoardCanvas();

    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("No se pudo generar la imagen del tablero."));
        return;
      }

      resolve(blob);
    }, "image/png");
  });
