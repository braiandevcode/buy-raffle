// =========================================================
// REFERENCIAS DEL DOM COMPARTIDAS POR EL FRONTEND
// =========================================================
export const $D = document;

export const $GRID = $D.getElementById("grid");
export const $BUYER_FORM = $D.getElementById("buyer-form");
export const $BUYER_NAME = $D.getElementById("buyer-name");
export const $BUYER_NAME_FIELD = $BUYER_NAME.closest(".field");
export const $BUYER_NAME_FEEDBACK = $D.querySelector("[data-name-feedback]");
export const $BUYER_LIST = $D.getElementById("buyer-list");
export const $PRIMARY_ACTIONS = $D.querySelector("[data-primary-actions]");
export const $SUBMIT_BUTTON = $D.querySelector("[data-submit-button]");
export const $FORM_TITLE = $D.querySelector("[data-form-title]");
export const $FORM_COPY = $D.querySelector("[data-form-copy]");
export const $STATUS_MESSAGE = $D.querySelector("[data-status-message]");
export const $STAT_AVAILABLE = $D.querySelector("[data-stat-available]");
export const $STAT_OCCUPIED = $D.querySelector("[data-stat-occupied]");
export const $STAT_BUYERS = $D.querySelector("[data-stat-buyers]");
export const $VIEW_TABS = [...$D.querySelectorAll("[data-view-tab]")];
export const $VIEW_PANELS = [...$D.querySelectorAll("[data-view-panel]")];
export const $TOAST_STACK = $D.querySelector("[data-toast-stack]");
export const $OPEN_NUMBER_MODAL = $D.getElementById("open-number-modal");
export const $NUMBER_MODAL = $D.querySelector("[data-number-modal]");
export const $CLOSE_NUMBER_MODAL = $D.getElementById("close-number-modal");
export const $CANCEL_NUMBER_MODAL = $D.getElementById("cancel-number-modal");
export const $CONFIRM_NUMBER_MODAL = $D.getElementById("confirm-number-modal");
export const $DOWNLOAD_BOARD = $D.getElementById("download-board");
export const $SHARE = $D.getElementById("share");
export const $MODAL_COPY = $D.querySelector("[data-modal-copy]");
export const $BULK_DELETE_TOGGLE = $D.getElementById("bulk-delete-toggle");
export const $BULK_DELETE_BUTTON = $D.getElementById("bulk-delete-button");
