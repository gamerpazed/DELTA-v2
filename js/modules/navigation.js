import { contactList, contactButtons, appState } from "./state.js";
import { setOpenContactsTab } from "./contacts.js";
import { stopCamera } from "./scanner.js";

import {
  body,
  chatsBtn,
  contactsBtn,
  settingsBtn,
  tabInfo,
  pageTitle,
  qrScannerContainer,
  qrCodeContainer,
  emptyChatList,
  emptyContactList,
  qrBar,
  searchBar,
  qrCode,
  qrScanner,
  settings,
  wrapper,
  contactPopup,
} from "./elements.js";

const tabs = [chatsBtn, contactsBtn, settingsBtn];

export function initializeNavigation() {
  const navigationType =
    performance.getEntriesByType("navigation")[0]?.type;

  if (navigationType === "navigate") {
    localStorage.removeItem("activeTab");
  }

  const previousActiveTab = localStorage.getItem("activeTab");

  // Lets contacts.js open the Contacts tab after adding a contact.
  setOpenContactsTab(tabManager);

  tabs.forEach(function (activeTab) {
    activeTab.style.backgroundColor = "#F6F6F8";
    activeTab.style.color = "#70769B";

    if (previousActiveTab === null && activeTab === chatsBtn) {
      activeTab.style.backgroundColor = "lightblue";
      activeTab.style.color = "#1A67EA";
    } else if (activeTab.id === previousActiveTab) {
      activeTab.style.backgroundColor = "lightblue";
      activeTab.style.color = "#1A67EA";
    }

    activeTab.addEventListener("click", function () {
      activeTab.style.backgroundColor = "lightblue";
      activeTab.style.color = "#1A67EA";

      localStorage.setItem("activeTab", activeTab.id);

      tabs.forEach(function (inactiveTab) {
        if (inactiveTab !== activeTab) {
          inactiveTab.style.backgroundColor = "#F6F6F8";
          inactiveTab.style.color = "#70769B";
        }
      });

      tabManager(activeTab.id);
    });
  });

  tabManager(previousActiveTab || chatsBtn.id);
}

export function tabManager(currentTab) {
  if (currentTab === contactsBtn.id) {
    wrapper.style.justifyContent = "normal";
    wrapper.style.alignItems = "normal";
    wrapper.style.gap = "0";

    contactButtons.forEach(function (contact) {
      contact.style.display = "flex";
    });
  } else {
    contactButtons.forEach(function (contact) {
      contact.style.display = "none";
    });
  }

  if (contactPopup.style.display === "flex") {
    contactPopup.style.display = "none";
    stopCamera();
    appState.activeQRScanner = false;
    qrScanner.style.backgroundColor = "#ECEBFF";
    qrScanner.style.color = "#5825C7";
  }

  if (currentTab === chatsBtn.id) {
    body.style.paddingTop = "170px";
    body.style.paddingBottom = "55px";
    body.style.paddingLeft = "0px";
    body.style.paddingRight = "0px";

    tabInfo.style.display = "block";
    tabInfo.textContent = "Message, share, stay connected";

    pageTitle.style.display = "block";
    pageTitle.textContent = "Chats";

    emptyChatList.style.display = "flex";
    emptyContactList.style.display = "none";

    settings.style.display = "none";
    qrBar.style.display = "none";
    searchBar.style.display = "flex";
    qrScannerContainer.style.display = "none";

    if (appState.activeQRCode) {
      appState.activeQRCode = false;
      qrCodeContainer.style.display = "none";
      qrCode.style.backgroundColor = "#ECEBFF";
      qrCode.style.color = "#5825C7";
    } else if (appState.activeQRScanner) {
      appState.activeQRScanner = false;
      qrScannerContainer.style.display = "none";
      qrScanner.style.backgroundColor = "#ECEBFF";
      qrScanner.style.color = "#5825C7";
      stopCamera();
    }
  } else if (currentTab === contactsBtn.id) {
    body.style.paddingTop = "170px";
    body.style.paddingBottom = "55px";
    body.style.paddingLeft = "0px";
    body.style.paddingRight = "0px";

    tabInfo.style.display = "block";
    tabInfo.textContent = "connect, chat, collaborate";

    pageTitle.style.display = "block";
    pageTitle.textContent = "Contacts";

    emptyContactList.style.display = "flex";
    emptyChatList.style.display = "none";

    settings.style.display = "none";
    qrBar.style.display = "flex";
    searchBar.style.display = "none";

    if (appState.activeQRCode) {
      wrapper.style.justifyContent = "center";
      wrapper.style.alignItems = "center";
      qrCodeContainer.style.display = "none";
      appState.activeQRCode = false;
      qrCode.style.backgroundColor = "#ECEBFF";
      qrCode.style.color = "#5825C7";
    }

    if (appState.activeQRScanner) {
      stopCamera();
      wrapper.style.justifyContent = "center";
      wrapper.style.alignItems = "center";
      qrScannerContainer.style.display = "none";
      appState.activeQRScanner = false;
      qrScanner.style.backgroundColor = "#ECEBFF";
      qrScanner.style.color = "#5825C7";
    }

    if (contactList.length) {
      wrapper.style.justifyContent = "normal";
      wrapper.style.alignItems = "normal";
      emptyContactList.style.display = "none";
    }
  } else if (currentTab === settingsBtn.id) {
    settings
      .querySelectorAll(
        ".profileBtn, .settingsOpt, .profileIcon, .settingsIcon, .settingsInfo, .settingsName",
      )
      .forEach(function (element) {
        element.style.display = "flex";
      });

    body.style.paddingTop = "120px";
    body.style.paddingBottom = "0px";
    body.style.paddingLeft = "0px";
    body.style.paddingRight = "0px";

    if (appState.activeQRCode) {
      appState.activeQRCode = false;
      qrCodeContainer.style.display = "none";
      qrCode.style.backgroundColor = "#ECEBFF";
      qrCode.style.color = "#5825C7";
    } else if (appState.activeQRScanner) {
      appState.activeQRScanner = false;
      qrScannerContainer.style.display = "none";
      qrScanner.style.backgroundColor = "#ECEBFF";
      qrScanner.style.color = "#5825C7";
      stopCamera();
    }

    tabInfo.style.display = "block";
    tabInfo.textContent = "Customize your experience";

    pageTitle.style.display = "block";
    pageTitle.textContent = "Settings";

    settings.style.display = "flex";

    emptyChatList.style.display = "none";
    emptyContactList.style.display = "none";

    qrBar.style.display = "none";
    searchBar.style.display = "none";
  }
}
