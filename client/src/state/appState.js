// =========================================================
// ESTADO GLOBAL DEL FRONTEND
// =========================================================
import { INITIAL_STATUS_MESSAGE } from "../config/appConfig.js";

export const state = {
  buyers: [],
  draftName: "",
  editingId: null,
  selectedNumbers: new Set(),
  modalSelectedNumbers: new Set(),
  isNumberModalOpen: false,
  statusMessage: INITIAL_STATUS_MESSAGE,
  currentView: "buy",
  isDeleteSelectionMode: false,
  selectedBuyerIdsForDelete: new Set(),
  toastTimeoutId: null,
  longPressTimeoutId: null,
};
