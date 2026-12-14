import { currentUser } from "./user.js";
import { contactList, contactButtons, appState } from "./state.js";
import { qrcodescanner, stopCamera } from "./scanner.js";

import {
  contactPopup,
  qrCode,
  qrScanner,
  emptyContactList,
  qrCodeContainer,
  qrScannerContainer,
  wrapper,
} from "./elements.js";

export function initializeQRSystem() {
  qrCode.addEventListener("click", function () {
    appState.activeQRCode = !appState.activeQRCode;
    showQRCode();
  });

  qrScanner.addEventListener("click", function () {
    appState.activeQRScanner = !appState.activeQRScanner;
    showQRScanner();
  });
}

function showQRCode() {
  if (appState.activeQRCode) {
    appState.activeQRScanner = false;

    qrCode.style.backgroundColor = "#0866F5";
    qrCode.style.color = "#FFFFFF";
    qrScanner.style.backgroundColor = "#ECEBFF";
    qrScanner.style.color = "#5825C7";

    emptyContactList.style.display = "none";
    qrCodeContainer.style.display = "flex";
    qrScannerContainer.style.display = "none";

    wrapper.style.justifyContent = "center";
    wrapper.style.alignItems = "center";
    wrapper.style.gap = "0";

    if (contactPopup.style.display === "flex") {
      contactPopup.style.display = "none";
      stopCamera();
    }

    if (contactList.length) {
      contactButtons.forEach(function (contact) {
        contact.style.display = "none";
      });
    }

    stopCamera();
    generateQRCode(JSON.stringify(currentUser));
    console.log("QRCODE ON");
  } else {
    qrCode.style.backgroundColor = "#ECEBFF";
    qrCode.style.color = "#5825C7";

    emptyContactList.style.display = "flex";
    qrCodeContainer.style.display = "none";
    qrCodeContainer.innerHTML = "";
    qrScannerContainer.style.display = "none";

    if (contactList.length) {
      contactButtons.forEach(function (contact) {
        contact.style.display = "flex";
      });

      wrapper.style.justifyContent = "normal";
      wrapper.style.alignItems = "normal";
      wrapper.style.gap = "0";
      emptyContactList.style.display = "none";
    }

    console.log("QRCODE OFF");
  }
}

function showQRScanner() {
  appState.activeQRCode = false;

  if (appState.activeQRScanner) {
    qrScanner.style.backgroundColor = "#0866F5";
    qrScanner.style.color = "#FFFFFF";
    qrCode.style.backgroundColor = "#ECEBFF";
    qrCode.style.color = "#5825C7";

    emptyContactList.style.display = "none";
    qrCodeContainer.style.display = "none";
    qrScannerContainer.style.display = "flex";

    if (contactButtons.length) {
      contactButtons.forEach(function (contact) {
        contact.style.display = "none";
      });

      wrapper.style.justifyContent = "center";
      wrapper.style.alignItems = "center";
      wrapper.style.gap = "0";
    }

    qrcodescanner();
    console.log("QRSCANNER ON");
  } else {
    qrScanner.style.backgroundColor = "#ECEBFF";
    qrScanner.style.color = "#5825C7";

    emptyContactList.style.display = "flex";
    qrScannerContainer.style.display = "none";
    qrCodeContainer.style.display = "none";

    if (contactPopup.style.display === "flex") {
      contactPopup.style.display = "none";
      stopCamera();
    }

    if (contactList.length) {
      contactButtons.forEach(function (contact) {
        contact.style.display = "flex";
      });

      emptyContactList.style.display = "none";
      wrapper.style.justifyContent = "normal";
      wrapper.style.alignItems = "normal";
      wrapper.style.gap = "0";
    }

    stopCamera();
    console.log("QRSCANNER OFF");
  }
}

function generateQRCode(data) {
  qrCodeContainer.innerHTML = "";

  new QRCode(qrCodeContainer, {
    text: data,
    width: 200,
    height: 200,
    colorDark: "#0866F5",
    colorLight: "#FFFFFF",
    correctLevel: QRCode.CorrectLevel.H,
  });
}
