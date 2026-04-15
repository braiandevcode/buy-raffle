import { state } from "../state/appState.js";
import { $BUYER_LIST, $D } from "../config/dom.js";
import { formatDate } from "../helper/formatDate.js";
import { formatNumber } from "../helper/formatNumber.js";
import { selectSortedBuyers } from "../selectors/selectSortedBuyers.js";
import { sortNumbers } from "../helper/sortNumbers.js";
import { renderBulkDeleteControls } from "./renderBulkDeleteControls.js";

// FUNCION QUE RENDERIZA EL LISTADO CRUD DE COMPRADORES
export const renderBuyerList = () => {
  const buyers = selectSortedBuyers();

  $BUYER_LIST.innerHTML = "";
  renderBulkDeleteControls();

  // SI LA LONGITUD DE COMPRADORES ES CERO
  if (buyers.length === 0) {
    const emptyState = $D.createElement("article");
    const emptyTitle = $D.createElement("p");
    const emptyCopy = $D.createElement("p");

    emptyState.className = "empty-state";
    emptyTitle.className = "empty-state__title";
    emptyCopy.className = "empty-state__copy";

    emptyTitle.textContent = "Aun no hay registros guardados";
    emptyCopy.textContent = "Los compradores registrados apareceran aqui junto con sus numeros asignados.";

    emptyState.append(emptyTitle, emptyCopy);
    $BUYER_LIST.appendChild(emptyState);
    return;
  }

  const fragment = $D.createDocumentFragment();

  buyers.forEach((buyer) => {
    const article = $D.createElement("article");
    const selectToggle = $D.createElement("label");
    const selectInput = $D.createElement("input");
    const selectControl = $D.createElement("span");
    const head = $D.createElement("div");
    const titleGroup = $D.createElement("div");
    const name = $D.createElement("p");
    const meta = $D.createElement("p");
    const numbersWrap = $D.createElement("div");
    const actions = $D.createElement("div");
    const editButton = $D.createElement("button");

    article.className = "buyer-card";
    head.className = "buyer-card__head";
    name.className = "buyer-card__name";
    meta.className = "buyer-card__meta";
    numbersWrap.className = "buyer-card__numbers";
    actions.className = "buyer-card__actions";
    article.dataset.buyerId = buyer.id;

    if (state.isDeleteSelectionMode) {
      article.classList.add("buyer-card--selection-mode");
    }

    if (state.selectedBuyerIdsForDelete.has(buyer.id)) {
      article.classList.add("buyer-card--checked");
    }

    selectToggle.className = `record-check ${state.isDeleteSelectionMode ? "record-check--visible" : ""}`;
    selectInput.type = "checkbox";
    selectInput.className = "record-check__input";
    selectInput.checked = state.selectedBuyerIdsForDelete.has(buyer.id);
    selectInput.dataset.action = "toggle-delete-selection";
    selectInput.dataset.buyerId = buyer.id;
    selectControl.className = "record-check__control";
    selectToggle.append(selectInput, selectControl);

    name.textContent = buyer.fullName;
    meta.textContent = `Actualizado: ${formatDate(buyer.updatedAt)} | ${buyer.numbers.length} numero(s)`;

    sortNumbers(buyer.numbers).forEach((number) => {
      const chip = $D.createElement("span");
      chip.className = "chip";
      chip.textContent = formatNumber(number);
      numbersWrap.appendChild(chip);
    });

    editButton.type = "button";
    editButton.className = "btn btn--small btn--success";
    editButton.dataset.action = "edit";
    editButton.dataset.buyerId = buyer.id;
    editButton.disabled = state.isDeleteSelectionMode;
    editButton.innerHTML =
      '<span class="icon-label"><i class="bi bi-pencil-square" aria-hidden="true"></i><span>Editar</span></span>';

    actions.append(editButton);
    titleGroup.append(name, meta);
    head.append(titleGroup);
    article.append(selectToggle, head, numbersWrap, actions);
    fragment.appendChild(article);
  });

  $BUYER_LIST.appendChild(fragment);
};
