// =========================================================
// REFERENCIAS DEL DOM Y CONSTANTES PRINCIPALES
// =========================================================
const $D = document;

const TOTAL_NUMBERS = 100;
const STORAGE_KEY = "sorteo-buyers-mock-v1";

const $GRID = $D.getElementById("grid");
const $BUYER_FORM = $D.getElementById("buyer-form");
const $BUYER_NAME = $D.getElementById("buyer-name");
const $BUYER_NAME_FIELD = $BUYER_NAME.closest(".field");
const $BUYER_NAME_FEEDBACK = $D.querySelector("[data-name-feedback]");
const $BUYER_LIST = $D.getElementById("buyer-list");
const $PRIMARY_ACTIONS = $D.querySelector("[data-primary-actions]");
const $SUBMIT_BUTTON = $D.querySelector("[data-submit-button]");
const $FORM_TITLE = $D.querySelector("[data-form-title]");
const $FORM_COPY = $D.querySelector("[data-form-copy]");
const $STATUS_MESSAGE = $D.querySelector("[data-status-message]");
const $STAT_AVAILABLE = $D.querySelector("[data-stat-available]");
const $STAT_OCCUPIED = $D.querySelector("[data-stat-occupied]");
const $STAT_BUYERS = $D.querySelector("[data-stat-buyers]");
const $VIEW_TABS = [...$D.querySelectorAll("[data-view-tab]")];
const $VIEW_PANELS = [...$D.querySelectorAll("[data-view-panel]")];
const $TOAST_STACK = $D.querySelector("[data-toast-stack]");
const $OPEN_NUMBER_MODAL = $D.getElementById("open-number-modal");
const $NUMBER_MODAL = $D.querySelector("[data-number-modal]");
const $CLOSE_NUMBER_MODAL = $D.getElementById("close-number-modal");
const $CANCEL_NUMBER_MODAL = $D.getElementById("cancel-number-modal");
const $CONFIRM_NUMBER_MODAL = $D.getElementById("confirm-number-modal");
const $DOWNLOAD_BOARD = $D.getElementById("download-board");
const $SHARE = $D.getElementById("share");
const $MODAL_COPY = $D.querySelector("[data-modal-copy]");
const $BULK_DELETE_TOGGLE = $D.getElementById("bulk-delete-toggle");
const $BULK_DELETE_BUTTON = $D.getElementById("bulk-delete-button");

// =========================================================
// MOCK INICIAL Y ESTADO GLOBAL DEL FRONTEND
// =========================================================
const MOCK_INITIAL_BUYERS = [
  {
    id: "mock-1",
    fullName: "Maria Fernandez",
    numbers: [3, 14, 27],
    createdAt: "2026-04-14T11:00:00.000Z",
    updatedAt: "2026-04-14T11:00:00.000Z",
  },
  {
    id: "mock-2",
    fullName: "Lucas Benitez",
    numbers: [45, 46, 88],
    createdAt: "2026-04-14T11:05:00.000Z",
    updatedAt: "2026-04-14T11:05:00.000Z",
  },
];

const state = {
  buyers: [],
  draftName: "",
  editingId: null,
  selectedNumbers: new Set(),
  modalSelectedNumbers: new Set(),
  isNumberModalOpen: false,
  statusMessage: "Complete el nombre del comprador para habilitar la seleccion de numeros.",
  currentView: "buy",
  isDeleteSelectionMode: false,
  selectedBuyerIdsForDelete: new Set(),
};

let toastTimeoutId = null;
let longPressTimeoutId = null;

// =========================================================
// HELPERS DE FORMATO Y PERSISTENCIA
// =========================================================
// FUNCION QUE CLONA EL MOCK INICIAL PARA EVITAR REFERENCIAS COMPARTIDAS
const cloneInitialBuyers = () => MOCK_INITIAL_BUYERS.map((buyer) => ({ ...buyer, numbers: [...buyer.numbers] }));

// FUNCION QUE FORMATEA LOS NUMEROS A DOS DIGITOS
const formatNumber = (number) => number.toString().padStart(2, "0");

// FUNCION QUE REDUCE EL NOMBRE PARA MOSTRARLO EN LA CELDA
const formatOwnerLabel = (fullName) => {
  const [firstName = "", lastName = ""] = fullName.split(" ");
  return [firstName, lastName].filter(Boolean).join(" ").slice(0, 16);
};

// FUNCION QUE GENERA UN ID PARA LOS REGISTROS MOCK
const generateId = () => {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `mock-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

// FUNCION QUE ORDENA LOS NUMEROS DE MENOR A MAYOR
const sortNumbers = (numbers) => [...numbers].sort((a, b) => a - b);

// FUNCION QUE INTENTA LEER LOS DATOS MOCK DESDE LOCALSTORAGE
const loadBuyers = () => {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      const initialBuyers = cloneInitialBuyers();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialBuyers));
      return initialBuyers;
    }

    const parsedValue = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      throw new Error("Formato de almacenamiento invalido.");
    }

    return parsedValue
      .filter((buyer) => buyer && typeof buyer.fullName === "string" && Array.isArray(buyer.numbers))
      .map((buyer) => ({
        ...buyer,
        numbers: sortNumbers(
          buyer.numbers
            .map((number) => Number(number))
            .filter((number) => Number.isInteger(number) && number >= 0 && number < TOTAL_NUMBERS),
        ),
      }));
  } catch (error) {
    console.error("No fue posible leer el mock local:", error);
    return cloneInitialBuyers();
  }
};

// FUNCION QUE GUARDA LOS DATOS MOCK EN LOCALSTORAGE
const persistBuyers = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.buyers));
  } catch (error) {
    console.error("No fue posible guardar el mock local:", error);
    state.statusMessage = "No se pudo persistir el mock en localStorage, pero la vista sigue operativa.";
  }
};

// FUNCION QUE ARMA EL MAPA DE NUMEROS OCUPADOS POR OTROS COMPRADORES
const getOccupiedMap = (excludedBuyerId = null) => {
  const occupiedMap = new Map();

  state.buyers.forEach((buyer) => {
    if (buyer.id === excludedBuyerId) {
      return;
    }

    buyer.numbers.forEach((number) => {
      occupiedMap.set(number, buyer);
    });
  });

  return occupiedMap;
};

// FUNCION QUE DETERMINA SI EL FORMULARIO YA PUEDE HABILITAR LA GRILLA
const canInteractWithGrid = () => validateBuyerName().isValid;

// FUNCION QUE ORDENA LOS REGISTROS PARA MOSTRAR LOS MAS RECIENTES ARRIBA
const getSortedBuyers = () =>
  [...state.buyers].sort((buyerA, buyerB) => new Date(buyerB.updatedAt) - new Date(buyerA.updatedAt));

// FUNCION QUE DEVUELVE EL TEXTO DE FECHA AMIGABLE
const formatDate = (isoDate) =>
  new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(isoDate));

// FUNCION QUE CREA UN SELLO SIMPLE DE FECHA PARA DESCARGAS
const formatFileStamp = () => {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const timePart = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
  return `${datePart}-${timePart}`;
};

// FUNCION QUE VALIDA EL NOMBRE COMPLETO DEL COMPRADOR
const validateBuyerName = (rawValue = state.draftName) => {
  const normalizedValue = rawValue.trim().replace(/\s+/g, " ");

  if (!normalizedValue) {
    return {
      isValid: false,
      normalizedValue,
      message: "Ingrese el nombre completo del comprador.",
    };
  }

  if (/\d/.test(normalizedValue)) {
    return {
      isValid: false,
      normalizedValue,
      message: "El nombre no puede incluir numeros.",
    };
  }

  if (!/^[\p{L}\s'-]+$/u.test(normalizedValue)) {
    return {
      isValid: false,
      normalizedValue,
      message: "Use solo letras, espacios, apostrofes o guiones.",
    };
  }

  const lettersCount = normalizedValue.match(/\p{L}/gu)?.length ?? 0;

  if (lettersCount < 3) {
    return {
      isValid: false,
      normalizedValue,
      message: "El nombre debe tener al menos 3 letras.",
    };
  }

  return {
    isValid: true,
    normalizedValue,
    message: "",
  };
};

// FUNCION QUE MUESTRA UNA NOTIFICACION BREVE Y CLARA
const showToast = (message, type = "info") => {
  if (!$TOAST_STACK) {
    return;
  }

  $TOAST_STACK.innerHTML = "";

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  const toast = $D.createElement("article");
  const label = $D.createElement("span");
  const body = $D.createElement("p");

  toast.className = `toast toast--${type}`;
  label.className = "toast__label";
  body.className = "toast__message";

  label.textContent =
    type === "success" ? "Accion completada" : type === "error" ? "Revise este punto" : "Aviso";
  body.textContent = message;

  toast.append(label, body);
  $TOAST_STACK.appendChild(toast);

  toastTimeoutId = setTimeout(() => {
    $TOAST_STACK.innerHTML = "";
    toastTimeoutId = null;
  }, 3200);
};

// =========================================================
// ESTADO DE SELECCION Y FLUJO DEL FORMULARIO
// =========================================================
// FUNCION QUE RESETEA EL MODO DE ELIMINACION MULTIPLE
const resetDeleteSelectionMode = () => {
  state.isDeleteSelectionMode = false;
  state.selectedBuyerIdsForDelete = new Set();
};

// FUNCION QUE ACTIVA EL MODO DE ELIMINACION Y DEFINE LOS REGISTROS MARCADOS
const enableDeleteSelectionMode = (selectedIds = []) => {
  if (selectedIds.length === 0) {
    resetDeleteSelectionMode();
    return;
  }

  state.isDeleteSelectionMode = true;
  state.selectedBuyerIdsForDelete = new Set(selectedIds);
};

// FUNCION QUE DEVUELVE SI EL CHECK MAESTRO DEBE VERSE ACTIVO
const isBulkToggleChecked = () =>
  state.isDeleteSelectionMode && state.buyers.length > 0 && state.selectedBuyerIdsForDelete.size > 0;

// FUNCION QUE ACTUALIZA EL ESTADO DEL TOOLBAR DE ELIMINACION
const renderBulkDeleteControls = () => {
  const hasSelection = state.selectedBuyerIdsForDelete.size > 0;
  const hasBuyers = state.buyers.length > 0;

  $BULK_DELETE_TOGGLE.disabled = !hasBuyers;
  $BULK_DELETE_TOGGLE.checked = isBulkToggleChecked();
  $BULK_DELETE_TOGGLE.indeterminate = false;
  $BULK_DELETE_BUTTON.disabled = !hasSelection;
};

// FUNCION QUE DEFINE LOS ICONOS Y TEXTOS DE LOS BOTONES PRINCIPALES
const renderPrimaryButtonLabels = (isEditing) => {
  $SUBMIT_BUTTON.innerHTML = isEditing
    ? '<span class="icon-label"><i class="bi bi-pencil-square" aria-hidden="true"></i><span>Editar numeros</span></span>'
    : '<span class="icon-label"><i class="bi bi-grid-3x3-gap-fill" aria-hidden="true"></i><span>Abrir tablero</span></span>';
};

// FUNCION QUE ABRE EL MODAL DEL TABLERO CON EL BORRADOR ACTUAL
const openNumberModal = () => {
  if (!canInteractWithGrid()) {
    const validation = validateBuyerName();
    state.statusMessage = validation.message;
    showToast(validation.message, "error");
    renderApp();
    return;
  }

  state.modalSelectedNumbers = new Set(state.selectedNumbers);
  state.isNumberModalOpen = true;
  renderApp();
};

// FUNCION QUE CIERRA EL MODAL Y LIMPIA EL BORRADOR ACTUAL
const closeNumberModal = () => {
  resetFormState();
  resetDeleteSelectionMode();
  setCurrentView("buy");
  renderApp();
};

// FUNCION QUE RESETEA EL FORMULARIO Y SU SELECCION
const resetFormState = () => {
  state.draftName = "";
  state.editingId = null;
  state.selectedNumbers = new Set();
  state.modalSelectedNumbers = new Set();
  state.isNumberModalOpen = false;
  state.statusMessage = "Complete el nombre del comprador para habilitar la seleccion de numeros.";
  $BUYER_FORM.reset();
};

// FUNCION QUE CAMBIA ENTRE LA VISTA DE COMPRA Y LA DE REGISTROS
const setCurrentView = (viewName) => {
  state.currentView = viewName;
};

// FUNCION QUE CARGA UN REGISTRO EXISTENTE EN MODO EDICION
const startEdition = (buyerId) => {
  const buyer = state.buyers.find((item) => item.id === buyerId);

  if (!buyer) {
    return;
  }

  resetDeleteSelectionMode();
  state.editingId = buyer.id;
  state.draftName = buyer.fullName;
  state.selectedNumbers = new Set(buyer.numbers);
  state.statusMessage = `Editando el registro de ${buyer.fullName}. Puede asignar o liberar numeros antes de actualizar.`;
  setCurrentView("buy");
  showToast(`Ahora esta editando el registro de ${buyer.fullName}.`, "info");
  $BUYER_NAME.value = buyer.fullName;

  renderApp();
  $BUYER_NAME.focus();
};

// FUNCION QUE MARCA O DESMARCA UN REGISTRO DENTRO DEL MODO DE ELIMINACION
const toggleBuyerDeleteSelection = (buyerId) => {
  if (!state.isDeleteSelectionMode) {
    return;
  }

  if (state.selectedBuyerIdsForDelete.has(buyerId)) {
    state.selectedBuyerIdsForDelete.delete(buyerId);
  } else {
    state.selectedBuyerIdsForDelete.add(buyerId);
  }

  if (state.selectedBuyerIdsForDelete.size === 0) {
    resetDeleteSelectionMode();
  }

  renderApp();
};

// FUNCION QUE ELIMINA TODOS LOS REGISTROS MARCADOS EN EL MODO MULTIPLE
const deleteSelectedBuyers = () => {
  const selectedIds = [...state.selectedBuyerIdsForDelete];

  if (selectedIds.length === 0) {
    showToast("Marque al menos un registro antes de eliminar.", "info");
    return;
  }

  const selectedBuyers = state.buyers.filter((buyer) => selectedIds.includes(buyer.id));
  const confirmed = globalThis.confirm(
    `Se eliminaran ${selectedBuyers.length} registro(s) seleccionados y sus numeros volveran a estar disponibles.`,
  );

  if (!confirmed) {
    return;
  }

  const selectedIdSet = new Set(selectedIds);
  state.buyers = state.buyers.filter((buyer) => !selectedIdSet.has(buyer.id));

  if (state.editingId && selectedIdSet.has(state.editingId)) {
    resetFormState();
  }

  resetDeleteSelectionMode();
  state.statusMessage = `Se eliminaron ${selectedBuyers.length} registro(s) seleccionados.`;
  showToast(`Se eliminaron ${selectedBuyers.length} registro(s).`, "success");
  persistBuyers();
  renderApp();
};

// =========================================================
// RENDERIZADO DE LA INTERFAZ
// =========================================================
// FUNCION QUE RENDERIZA LA AYUDA DE VALIDACION DEL CAMPO NOMBRE
const renderBuyerNameFeedback = () => {
  const { isValid, message } = validateBuyerName();
  const shouldShowError = state.draftName.trim().length > 0 && !isValid;

  $BUYER_NAME.setAttribute("aria-invalid", String(shouldShowError));
  $BUYER_NAME_FIELD.classList.toggle("field--invalid", shouldShowError);
  $BUYER_NAME_FEEDBACK.textContent = shouldShowError ? message : "";
  $BUYER_NAME_FEEDBACK.classList.toggle("field__feedback--error", shouldShowError);
};

// FUNCION QUE REFRESCA LOS TEXTOS DEL FORMULARIO SEGUN EL MODO ACTUAL
const renderFormState = () => {
  const isEditing = Boolean(state.editingId);
  const hasValidName = validateBuyerName().isValid;

  $FORM_TITLE.textContent = isEditing ? "Editar registro del comprador" : "Registrar comprador";
  $FORM_COPY.textContent = isEditing
    ? "Corrija el nombre si hace falta y abra el tablero para actualizar los numeros."
    : "Ingrese un nombre valido y abra el tablero para elegir los numeros del comprador.";
  renderPrimaryButtonLabels(isEditing);
  $PRIMARY_ACTIONS.classList.remove("is-hidden");
  $SUBMIT_BUTTON.disabled = !hasValidName;
  $STATUS_MESSAGE.textContent = state.statusMessage;
  $MODAL_COPY.textContent = isEditing
    ? `Revise los numeros de ${state.draftName.trim() || "este comprador"} y confirme para actualizar el registro.`
    : `Elija los numeros para ${state.draftName.trim() || "este comprador"} y confirme para guardar el registro.`;
};

// FUNCION QUE SINCRONIZA LOS TABS Y PANELES SEGUN LA VISTA ACTIVA
const renderViewState = () => {
  $VIEW_TABS.forEach((tabButton) => {
    const isActive = tabButton.dataset.viewTab === state.currentView;
    tabButton.classList.toggle("is-active", isActive);
    tabButton.setAttribute("aria-pressed", String(isActive));
  });

  $VIEW_PANELS.forEach((panel) => {
    const isActive = panel.dataset.viewPanel === state.currentView;
    panel.classList.toggle("is-active", isActive);
  });
};

// FUNCION QUE ACTUALIZA EL ESTADO VISUAL DEL MODAL
const renderModalState = () => {
  const isOpen = state.isNumberModalOpen;

  $NUMBER_MODAL.classList.toggle("is-hidden", !isOpen);
  $GRID.classList.toggle("is-locked", !canInteractWithGrid());
  $D.body.style.overflow = isOpen ? "hidden" : "";
};

// FUNCION QUE RECALCULA LOS TOTALES DEL TABLERO
const renderStats = () => {
  const occupiedCount = state.buyers.reduce((accumulator, buyer) => accumulator + buyer.numbers.length, 0);

  $STAT_AVAILABLE.textContent = String(TOTAL_NUMBERS - occupiedCount);
  $STAT_OCCUPIED.textContent = String(occupiedCount);
  $STAT_BUYERS.textContent = String(state.buyers.length);
};

// FUNCION QUE RENDERIZA EL TABLERO COMPLETO DE NUMEROS
const renderGrid = () => {
  const occupiedMap = getOccupiedMap(state.editingId);
  const canSelect = canInteractWithGrid();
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

// FUNCION QUE RENDERIZA EL LISTADO CRUD DE COMPRADORES
const renderBuyerList = () => {
  const buyers = getSortedBuyers();

  $BUYER_LIST.innerHTML = "";
  renderBulkDeleteControls();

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

// FUNCION CENTRAL QUE REDIBUJA TODO EL FRONTEND
const renderApp = () => {
  renderViewState();
  renderFormState();
  renderModalState();
  renderBuyerNameFeedback();
  renderStats();
  renderGrid();
  renderBuyerList();
};

// =========================================================
// INTERACCION DEL TABLERO Y ACCIONES DE REGISTRO
// =========================================================
// FUNCION QUE ACTIVA EL MODO DE ELIMINACION POR TOUCH PROLONGADO EN MOVIL
const startBuyerLongPress = (buyerId) => {
  longPressTimeoutId = setTimeout(() => {
    enableDeleteSelectionMode([buyerId]);
    showToast("Modo de eliminacion activado. Puede marcar mas registros si lo desea.", "info");
    renderApp();
    longPressTimeoutId = null;
  }, 550);
};

// FUNCION QUE CORTA EL TOUCH PROLONGADO SI EL USUARIO NO COMPLETA EL GESTO
const cancelBuyerLongPress = () => {
  if (longPressTimeoutId) {
    clearTimeout(longPressTimeoutId);
    longPressTimeoutId = null;
  }
};

// FUNCION QUE ALTERNA UNA CELDA DISPONIBLE DENTRO DEL BORRADOR ACTUAL
const toggleDraftNumber = (number) => {
  if (!canInteractWithGrid()) {
    state.statusMessage = "Primero complete el nombre del comprador para habilitar el tablero.";
    showToast("Primero complete el nombre del comprador.", "error");
    renderApp();
    return;
  }

  const occupiedMap = getOccupiedMap(state.editingId);

  if (occupiedMap.has(number)) {
    state.statusMessage = `${formatNumber(number)} ya fue asignado a ${occupiedMap.get(number).fullName}.`;
    showToast(`${formatNumber(number)} ya esta asignado a otro comprador.`, "error");
    renderApp();
    return;
  }

  const activeSelection = state.isNumberModalOpen ? state.modalSelectedNumbers : state.selectedNumbers;

  if (activeSelection.has(number)) {
    activeSelection.delete(number);
    state.statusMessage = `Numero ${formatNumber(number)} quitado del tablero actual.`;
  } else {
    activeSelection.add(number);
    state.statusMessage = `Numero ${formatNumber(number)} listo para asignar a ${state.draftName.trim()}.`;
  }

  renderApp();
};

// FUNCION QUE VALIDA Y GUARDA EL ALTA O ACTUALIZACION DEL REGISTRO
const saveBuyer = (numbersToSave = [...state.selectedNumbers]) => {
  const { isValid, normalizedValue, message } = validateBuyerName();
  const normalizedName = normalizedValue;
  const selectedNumbers = sortNumbers([...numbersToSave]);
  const occupiedMap = getOccupiedMap(state.editingId);

  if (!isValid) {
    state.statusMessage = message;
    showToast(message, "error");
    renderApp();
    return;
  }

  if (selectedNumbers.length === 0) {
    state.statusMessage = "Seleccione al menos un numero antes de guardar el registro.";
    showToast("Seleccione al menos un numero antes de guardar.", "error");
    renderApp();
    return;
  }

  const conflictingNumber = selectedNumbers.find((number) => occupiedMap.has(number));

  if (typeof conflictingNumber === "number") {
    state.statusMessage = `El numero ${formatNumber(conflictingNumber)} ya esta asignado a otro comprador.`;
    showToast(`El numero ${formatNumber(conflictingNumber)} ya esta asignado.`, "error");
    renderApp();
    return;
  }

  const now = new Date().toISOString();

  if (state.editingId) {
    state.buyers = state.buyers.map((buyer) =>
      buyer.id === state.editingId
        ? {
            ...buyer,
            fullName: normalizedName,
            numbers: selectedNumbers,
            updatedAt: now,
          }
        : buyer,
    );

    state.statusMessage = `Registro actualizado para ${normalizedName}.`;
  } else {
    state.buyers = [
      {
        id: generateId(),
        fullName: normalizedName,
        numbers: selectedNumbers,
        createdAt: now,
        updatedAt: now,
      },
      ...state.buyers,
    ];

    state.statusMessage = `Registro creado para ${normalizedName}.`;
  }

  persistBuyers();
  resetFormState();
  setCurrentView("buy");
  state.statusMessage = `El registro de ${normalizedName} fue guardado correctamente.`;
  showToast(`El registro de ${normalizedName} fue guardado correctamente.`, "success");
  renderApp();
  return true;
};

// FUNCION QUE CONFIRMA LOS NUMEROS DEL MODAL Y RECIEN AHI GUARDA EL REGISTRO
const confirmModalSelection = () => {
  if (!state.isNumberModalOpen) {
    showToast("Primero debe abrir el tablero para confirmar la seleccion.", "error");
    return;
  }

  if (!canInteractWithGrid()) {
    showToast(validateBuyerName().message, "error");
    return;
  }

  state.selectedNumbers = new Set(state.modalSelectedNumbers);
  const didSave = saveBuyer([...state.modalSelectedNumbers]);

  if (!didSave) {
    state.isNumberModalOpen = true;
    renderApp();
  }
};

// =========================================================
// EXPORTACION Y COMPARTIDO DEL TABLERO
// =========================================================
// FUNCION QUE DIBUJA UN RESUMEN DEL TABLERO EN CANVAS PARA DESCARGAR O COMPARTIR
const createBoardCanvas = () => {
  const canvas = $D.createElement("canvas");
  const context = canvas.getContext("2d");
  const width = 1120;
  const cellSize = 90;
  const padding = 40;
  const gridTop = 220;
  const height = gridTop + cellSize * 10 + 40;
  const occupiedMap = getOccupiedMap();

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

// FUNCION QUE CONVIERTE EL CANVAS EN BLOB PNG
const getBoardBlob = () =>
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

// FUNCION QUE DESCARGA LA IMAGEN DEL TABLERO ACTUAL
const downloadBoardImage = async () => {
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

// FUNCION QUE PREPARA UN ARCHIVO PARA EL COMPARTIDO NATIVO
const getBoardFile = async () => {
  const blob = await getBoardBlob();
  return new File([blob], `tablero-sorteo-${formatFileStamp()}.png`, { type: "image/png" });
};

// FUNCION QUE INTENTA COMPARTIR LA IMAGEN DEL TABLERO MEDIANTE EL MENU NATIVO DEL DISPOSITIVO
const shareBoardImage = async () => {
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

// =========================================================
// EVENTOS DEL FRONTEND
// =========================================================
// FUNCION QUE SINCRONIZA EL INPUT DEL NOMBRE CON EL BORRADOR ACTUAL
const syncBuyerNameField = (event) => {
  state.draftName = event.target.value;
  const validation = validateBuyerName(state.draftName);

  if (!state.draftName.trim()) {
    state.statusMessage = "Complete el nombre del comprador para habilitar la seleccion de numeros.";
  } else if (!validation.isValid) {
    state.statusMessage = validation.message;
  } else if (state.selectedNumbers.size === 0) {
    state.statusMessage = "Nombre valido. Ahora puede abrir el tablero para seleccionar numeros.";
  } else {
    state.statusMessage = `${state.selectedNumbers.size} numero(s) listos para guardar en este registro.`;
  }

  renderApp();
};

// EVENTO QUE SINCRONIZA EL INPUT DEL NOMBRE CON EL BORRADOR ACTUAL
$BUYER_NAME.addEventListener("input", syncBuyerNameField);
$BUYER_NAME.addEventListener("change", syncBuyerNameField);

// EVENTO QUE MANEJA LOS CLICS DEL TABLERO DE NUMEROS
$GRID.addEventListener("click", (event) => {
  const target = event.target.closest(".cell");

  if (!target || !target.dataset.number) {
    return;
  }

  toggleDraftNumber(Number(target.dataset.number));
});

// EVENTO QUE EVITA EL SUBMIT NATURAL DEL FORMULARIO
$BUYER_FORM.addEventListener("submit", (event) => {
  event.preventDefault();
});

// EVENTO DELEGADO PARA EDITAR O MARCAR REGISTROS DESDE EL LISTADO
$BUYER_LIST.addEventListener("click", (event) => {
  if (event.target.closest(".record-check")) {
    return;
  }

  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const { action, buyerId } = actionButton.dataset;

    if (action === "edit") {
      if (state.isDeleteSelectionMode) {
        showToast("Desactive la eliminacion para volver a editar un registro.", "info");
        return;
      }

      startEdition(buyerId);
    }

    return;
  }

  const buyerCard = event.target.closest("[data-buyer-id]");

  if (!buyerCard || !state.isDeleteSelectionMode) {
    return;
  }

  toggleBuyerDeleteSelection(buyerCard.dataset.buyerId);
});

$BUYER_LIST.addEventListener("change", (event) => {
  const deleteInput = event.target.closest('[data-action="toggle-delete-selection"]');

  if (!deleteInput) {
    return;
  }

  toggleBuyerDeleteSelection(deleteInput.dataset.buyerId);
});

$BUYER_LIST.addEventListener("touchstart", (event) => {
  const buyerCard = event.target.closest("[data-buyer-id]");

  if (!buyerCard || state.isDeleteSelectionMode || event.target.closest("button, .record-check")) {
    return;
  }

  startBuyerLongPress(buyerCard.dataset.buyerId);
}, { passive: true });

$BUYER_LIST.addEventListener("touchend", cancelBuyerLongPress, { passive: true });
$BUYER_LIST.addEventListener("touchcancel", cancelBuyerLongPress, { passive: true });
$BUYER_LIST.addEventListener("touchmove", cancelBuyerLongPress, { passive: true });

$BULK_DELETE_TOGGLE.addEventListener("change", (event) => {
  if (event.target.checked) {
    enableDeleteSelectionMode(state.buyers.map((buyer) => buyer.id));
    showToast("Modo eliminacion activo. Desmarque los registros que no quiera borrar.", "info");
  } else {
    resetDeleteSelectionMode();
    showToast("Modo eliminacion desactivado.", "info");
  }

  renderApp();
});

$BULK_DELETE_BUTTON.addEventListener("click", deleteSelectedBuyers);

// EVENTO QUE CAMBIA LA VISTA ACTIVA EN MOBILE
$VIEW_TABS.forEach((tabButton) => {
  tabButton.addEventListener("click", () => {
    setCurrentView(tabButton.dataset.viewTab);
    renderApp();
  });
});

// EVENTOS DEL MODAL DE NUMEROS
$OPEN_NUMBER_MODAL.addEventListener("click", openNumberModal);
$CLOSE_NUMBER_MODAL.addEventListener("click", closeNumberModal);
$CANCEL_NUMBER_MODAL.addEventListener("click", closeNumberModal);
$CONFIRM_NUMBER_MODAL.addEventListener("click", confirmModalSelection);

$NUMBER_MODAL.addEventListener("click", (event) => {
  if (event.target === $NUMBER_MODAL) {
    closeNumberModal();
  }
});

// EVENTOS DE EXPORTACION Y COMPARTIDO
$DOWNLOAD_BOARD.addEventListener("click", downloadBoardImage);
$SHARE.addEventListener("click", () => shareBoardImage());

// =========================================================
// ARRANQUE DE LA APP
// =========================================================
// FUNCION DE ARRANQUE DEL FRONTEND MOCK
const buildContent = () => {
  state.buyers = loadBuyers();
  renderApp();
};

$D.addEventListener("DOMContentLoaded", buildContent);
