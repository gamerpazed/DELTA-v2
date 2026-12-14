// Shared application state.

export const contactList =
  JSON.parse(localStorage.getItem("savedContacts")) || [];

export const contactButtons = [];

export const appState = {
  activeQRCode: false,
  activeQRScanner: false,
};
