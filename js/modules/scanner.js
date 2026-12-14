import { contactCardCreation } from "./contacts.js";
import { appState } from "./state.js";

import {
  contactPopup,
  contactStatus,
  contactUserName,
  userID,
  addContact,
  rejectContact,
  wrapper,
  qrScannerContainer,
  scanStatus,
  scanResult,
  qrScanner,
} from "./elements.js";

// html5-qrcode is loaded before main.js in main.html.
const scanner = new Html5Qrcode("reader");

let scannerRunning = false;
let scanHandled = false;

export async function qrcodescanner() {
  if (scannerRunning) return;

  scanHandled = false;
  scanStatus.textContent = "Starting camera...";
  scanResult.textContent = "";

  try {
    await scanner.start(
      { facingMode: "environment" },
      {
        fps: 10,
        qrbox: {
          width: 200,
          height: 290,
        },
      },
      async function (decodedText) {
        if (scanHandled) return;

        let userData;

        try {
          userData = JSON.parse(decodedText);
        } catch (error) {
          scanStatus.textContent = "Invalid DELTA QR code";
          return;
        }

        if (
          typeof userData.username !== "string" ||
          !userData.username.trim() ||
          typeof userData.id !== "string" ||
          !userData.id.trim()
        ) {
          scanStatus.textContent = "Invalid DELTA QR code";
          return;
        }

        scanHandled = true;

        const scannedDeltaUser = {
          username: userData.username,
          id: userData.id,
        };

        await stopCamera();
        contactValidation(scannedDeltaUser);
      },
      function (errorMessage) {
        // Normal scanning misses are ignored.
      },
    );

    scannerRunning = true;
    scanStatus.textContent = "Scanning...";
  } catch (error) {
    console.error(error);
    scanStatus.textContent = "Could not start camera";
  }
}

export async function stopCamera() {
  if (!scannerRunning) return;

  try {
    await scanner.stop();
    scannerRunning = false;
    console.log("Camera stopped");
  } catch (error) {
    console.error("Camera Error:", error);
    scanStatus.textContent = error.name + ": " + error.message;
  }
}

function contactValidation(scannedContact) {
  let decisionMade = false;

  wrapper.style.justifyContent = "center";
  wrapper.style.alignItems = "center";
  wrapper.style.gap = "0";

  qrScannerContainer.style.display = "none";
  contactPopup.style.display = "flex";
  contactStatus.textContent = "Contact Found";
  contactUserName.textContent = scannedContact.username;
  userID.textContent = scannedContact.id;

  addContact.onclick = function () {
    if (decisionMade) return;

    decisionMade = true;
    contactPopup.style.display = "none";
    appState.activeQRScanner = false;
    qrScanner.style.backgroundColor = "#ECEBFF";
    qrScanner.style.color = "#5825C7";

    contactCardCreation(scannedContact);
  };

  rejectContact.onclick = function () {
    if (decisionMade) return;

    decisionMade = true;
    contactPopup.style.display = "none";
    appState.activeQRScanner = true;
    qrScannerContainer.style.display = "flex";
    qrcodescanner();
  };
}
