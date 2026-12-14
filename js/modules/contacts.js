import { contactList, contactButtons } from "./state.js";
import { contactsBtn, wrapper } from "./elements.js";

// navigation.js supplies this callback after it initializes.
let openContactsTab = function () {};

export function setOpenContactsTab(callback) {
  openContactsTab = callback;
}

function createContactElement(contactData) {
  const contact = document.createElement("button");

  contact.classList.add("contactCard");
  contact.type = "button";
  contact.dataset.userId = contactData.id;

  contact.innerHTML = `
    <span class="profilePic" data-icon="user"></span>
    <div class="userInfo">
      <div class="userName"></div>
      <div class="previousTxt"></div>
    </div>
  `;

  contact.querySelector(".userName").textContent = contactData.username;
  contact.querySelector(".previousTxt").textContent =
    `HI IM ${contactData.username}`;

  wrapper.prepend(contact);
  contactButtons.push(contact);

  // svg-assets.js is loaded as a normal script in main.html.
  // Its loadIcons function is therefore available on window.
  if (typeof window.loadIcons === "function") {
    window.loadIcons();
  }

  return contact;
}

export function contactCardCreation(contactData) {
  const contactExists = contactList.some(function (contact) {
    return contact.id === contactData.id;
  });

  if (contactExists) {
    alert("Contact already exists");
    openContactsTab(contactsBtn.id);
    return;
  }

  createContactElement(contactData);

  contactList.unshift(contactData);
  localStorage.setItem("savedContacts", JSON.stringify(contactList));

  openContactsTab(contactsBtn.id);
}

export function loadSavedContacts() {
  contactList.forEach(function (contactData) {
    createContactElement(contactData);
  });
}
