// =========================================================
// RENDERIZADO DE LA INTERFAZ
// =========================================================
import { renderBuyerList } from "./renderBuyerList.js";
import { renderBuyerNameFeedback } from "./renderBuyerNameFeedback.js";
import { renderFormState } from "./renderFormState.js";
import { renderGrid } from "./renderGrid.js";
import { renderModalState } from "./renderModalState.js";
import { renderStats } from "./renderStats.js";
import { renderViewState } from "./renderViewState.js";

// FUNCION CENTRAL QUE REDIBUJA TODO EL FRONTEND
export const renderApp = () => {
  renderViewState();
  renderFormState();
  renderModalState();
  renderBuyerNameFeedback();
  renderStats();
  renderGrid();
  renderBuyerList();
};
