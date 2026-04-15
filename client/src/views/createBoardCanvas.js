import { TOTAL_NUMBERS } from "../config/appConfig.js";
import { state } from "../state/appState.js";
import { $D } from "../config/dom.js";
import { formatDate } from "../helper/formatDate.js";
import { formatNumber } from "../helper/formatNumber.js";
import { formatOwnerLabel } from "../helper/formatOwnerLabel.js";
import { selectOccupiedNumbersMap } from "../selectors/selectOccupiedNumbersMap.js";

// FUNCION QUE DIBUJA UN RESUMEN DEL TABLERO EN CANVAS PARA DESCARGAR O COMPARTIR
export const createBoardCanvas = () => {
  const canvas = $D.createElement("canvas");
  const context = canvas.getContext("2d");
  const width = 1120;
  const cellSize = 90;
  const padding = 40;
  const gridTop = 220;
  const height = gridTop + cellSize * 10 + 40;
  const occupiedMap = selectOccupiedNumbersMap();

  canvas.width = width;
  canvas.height = height;

  context.fillStyle = "#f4fbff";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#1f6fa8";
  context.fillRect(0, 0, width, 150);
  context.fillStyle = "#f6fbff";
  context.font = "bold 42px Segoe UI";
  context.fillText("Tablero actualizado del sorteo", padding, 70);
  context.font = "24px Segoe UI";
  context.fillText(`Generado: ${formatDate(new Date().toISOString())}`, padding, 112);

  const occupiedCount = state.buyers.reduce((accumulator, buyer) => accumulator + buyer.numbers.length, 0);
  const stats = [
    `Disponibles: ${TOTAL_NUMBERS - occupiedCount}`,
    `Ocupados: ${occupiedCount}`,
    `Registros: ${state.buyers.length}`,
  ];

  context.fillStyle = "#17324d";
  context.font = "bold 24px Segoe UI";
  stats.forEach((label, index) => {
    context.fillText(label, padding + index * 280, 185);
  });

  for (let number = 0; number < TOTAL_NUMBERS; number += 1) {
    const row = Math.floor(number / 10);
    const column = number % 10;
    const x = padding + column * cellSize;
    const y = gridTop + row * cellSize;
    const owner = occupiedMap.get(number);

    context.fillStyle = owner ? "#d9f1f7" : "#ffffff";
    context.strokeStyle = owner ? "#26708e" : "#9fc3df";
    context.lineWidth = 2;
    context.fillRect(x, y, cellSize - 10, cellSize - 10);
    context.strokeRect(x, y, cellSize - 10, cellSize - 10);

    context.fillStyle = owner ? "#26708e" : "#17324d";
    context.font = "bold 22px Segoe UI";
    context.fillText(formatNumber(number), x + 12, y + 30);

    if (owner) {
      context.font = "14px Segoe UI";
      context.fillText(formatOwnerLabel(owner.fullName), x + 12, y + 55);
    }
  }

  return canvas;
};
