import { TOTAL_NUMBERS } from "../config/appConfig.js";
import { state } from "../state/appState.js";
import { $D, $GRID } from "../config/dom.js";
import { selectCanUseNumberBoard } from "../selectors/selectCanUseNumberBoard.js";
import { formatNumber } from "../helper/formatNumber.js";
import { formatOwnerLabel } from "../helper/formatOwnerLabel.js";
import { selectOccupiedNumbersMap } from "../selectors/selectOccupiedNumbersMap.js";

// FUNCION QUE RENDERIZA EL TABLERO COMPLETO DE NUMEROS
export const renderGrid = () => {
  const occupiedMap = selectOccupiedNumbersMap(state.editingId);
  const canSelect = selectCanUseNumberBoard();
  const activeSelection = state.isNumberModalOpen ? state.modalSelectedNumbers : state.selectedNumbers;
  const fragment = $D.createDocumentFragment();

  $GRID.innerHTML = "";

  for (let number = 0; number < TOTAL_NUMBERS; number += 1) {
    const buyerOwner = occupiedMap.get(number);
    const isSelected = activeSelection.has(number);
    const isTaken = Boolean(buyerOwner);

    const button = $D.createElement("button");
    const numberLabel = $D.createElement("span");
    const ownerLabel = $D.createElement("span");

    button.type = "button";
    button.className = "cell";
    button.dataset.number = String(number);
    button.title = `Numero ${formatNumber(number)}`;

    numberLabel.className = "cell__number";
    numberLabel.textContent = formatNumber(number);
    button.appendChild(numberLabel);

    if (isTaken) {
      button.classList.add("cell--taken", "cell--blocked");
      button.disabled = true;
      button.title = `${formatNumber(number)} ocupado por ${buyerOwner.fullName}`;
      ownerLabel.className = "cell__owner";
      ownerLabel.textContent = formatOwnerLabel(buyerOwner.fullName);
      button.appendChild(ownerLabel);
    } else if (isSelected) {
      button.classList.add("cell--selected");
      button.disabled = !canSelect;

      if (!canSelect) {
        button.classList.add("cell--disabled");
      }

      ownerLabel.className = "cell__owner";
      ownerLabel.textContent = "Seleccionado";
      button.appendChild(ownerLabel);
    } else if (!canSelect) {
      button.classList.add("cell--disabled");
      button.disabled = true;
      ownerLabel.className = "cell__owner";
      ownerLabel.textContent = "Ingrese nombre";
      button.appendChild(ownerLabel);
    }

    fragment.appendChild(button);
  }

  $GRID.appendChild(fragment);
};
