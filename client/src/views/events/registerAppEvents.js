import { registerFormEvents } from "./formEvents.js";
import { registerGridEvents } from "./gridEvents.js";
import { registerModalEvents } from "./modalEvents.js";
import { registerNavigationEvents } from "./navigationEvents.js";
import { registerRecordsEvents } from "./recordsEvents.js";
import { registerShareEvents } from "./shareEvents.js";
import { registerTouchEvents } from "./touchEvents.js";

// FUNCION QUE REGISTRA TODOS LOS EVENTOS DEL FRONTEND
export const registerAppEvents = () => {
  registerFormEvents();
  registerGridEvents();
  registerModalEvents();
  registerNavigationEvents();
  registerRecordsEvents();
  registerShareEvents();
  registerTouchEvents();
};
