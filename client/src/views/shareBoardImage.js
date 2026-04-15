import { downloadBoardImage } from "./downloadBoardImage.js";
import { getBoardFile } from "./getBoardFile.js";
import { showToast } from "./feedback/showToast.js";

// FUNCION QUE INTENTA COMPARTIR LA IMAGEN DEL TABLERO MEDIANTE EL MENU NATIVO DEL DISPOSITIVO
export const shareBoardImage = async () => {
  try {
    if (!globalThis.navigator?.share || !globalThis.navigator?.canShare) {
      await downloadBoardImage();
      showToast(
        `No se pudo abrir desde aqui. La imagen del tablero ya se descargo para compartirla manualmente.`,
        "info",
      );
      return;
    }

    const file = await getBoardFile();

    if (!globalThis.navigator.canShare({ files: [file] })) {
      await downloadBoardImage();
      showToast(
        "La imagen no se pudo compartir directo desde este navegador. Ya se descargo el tablero para enviarlo manualmente.",
        "info",
      );
      return;
    }

    await globalThis.navigator.share({
      title: "Tablero actualizado del sorteo",
      files: [file],
    });

    showToast("Se abrio el menu para compartir la imagen del tablero.", "success");
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error(error);
      showToast("No fue posible preparar la imagen del tablero para compartir.", "error");
    }
  }
};
