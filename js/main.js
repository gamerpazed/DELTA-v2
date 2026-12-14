import { loadSavedContacts } from "./modules/contacts.js";
import { initializeNavigation } from "./modules/navigation.js";
import { initializeQRSystem } from "./modules/qrSystem.js";
import { initializeChat } from "./modules/chat.js";

// Build the saved contacts before navigation decides which tab is visible.
loadSavedContacts();

initializeNavigation();
initializeQRSystem();
initializeChat();
