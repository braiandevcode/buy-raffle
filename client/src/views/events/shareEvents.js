import { $DOWNLOAD_BOARD, $SHARE } from "../../config/dom.js";
import { downloadBoardImage } from "../downloadBoardImage.js";
import { shareBoardImage } from "../shareBoardImage.js";

// FUNCION QUE REGISTRA LOS EVENTOS DE COMPARTIDO
export const registerShareEvents = () => {
  // EVENTO DE DESCARGA
  $DOWNLOAD_BOARD.addEventListener("click", downloadBoardImage);

  // EVENTO DE COMPARTIDO
  $SHARE.addEventListener("click", () => shareBoardImage());
};
