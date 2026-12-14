import { contactList } from "./state.js";
import { wrapper, contactWrapper, body } from "./elements.js";
import { currentUser } from "./user.js";

const backBtn = document.querySelector("#backBtn");
const contactName = document.querySelector(".contactName");
const onlineStatus = document.querySelector(".onlineStatus");
const chatArea = document.querySelector("#chatArea");
const messageForm = document.querySelector("#messageForm");
const messageInput = document.querySelector("#messageInput");

const MESSAGE_STORAGE_KEY = "deltaMessages";

// The currently selected contact.
export let selectedContact = null;

function getAllMessages() {
  try {
    return JSON.parse(localStorage.getItem(MESSAGE_STORAGE_KEY)) || {};
  } catch (error) {
    console.error("Could not read saved messages:", error);
    return {};
  }
}

function getContactMessages(contactId) {
  const allMessages = getAllMessages();
  return allMessages[String(contactId)] || [];
}

function saveContactMessage(contactId, message) {
  const allMessages = getAllMessages();
  const key = String(contactId);

  if (!Array.isArray(allMessages[key])) {
    allMessages[key] = [];
  }

  allMessages[key].push(message);
  localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(allMessages));
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString([], {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function createDateLabel(timestamp) {
  const dateLabel = document.createElement("div");
  dateLabel.className = "chatDate";
  dateLabel.textContent = formatDate(timestamp);
  return dateLabel;
}

function createMessageElement(message) {
  const messageElement = document.createElement("div");
  const ownId = currentUser.id == null ? "local-user" : String(currentUser.id);
  const isSent = String(message.senderId) === ownId;

  messageElement.className = isSent ? "sentMessage" : "receivedMessage";

  const messageText = document.createElement("div");
  messageText.textContent = message.text;

  const messageTime = document.createElement("span");
  messageTime.className = "messageTime";
  messageTime.textContent = formatTime(message.timestamp);

  messageElement.append(messageText, messageTime);
  return messageElement;
}

function displayMessages() {
  if (!selectedContact) return;

  chatArea.innerHTML = "";
  const messages = getContactMessages(selectedContact.id);
  let previousDate = "";

  messages.forEach(function (message) {
    const messageDate = new Date(message.timestamp).toDateString();

    if (messageDate !== previousDate) {
      chatArea.append(createDateLabel(message.timestamp));
      previousDate = messageDate;
    }

    chatArea.append(createMessageElement(message));
  });

  chatArea.scrollTop = chatArea.scrollHeight;
  updateContactPreview();
}

function updateContactPreview() {
  if (!selectedContact) return;

  const messages = getContactMessages(selectedContact.id);
  const contactButton = wrapper.querySelector(
    `.contactCard[data-user-id="${CSS.escape(String(selectedContact.id))}"]`,
  );

  if (!contactButton) return;

  const preview = contactButton.querySelector(".previousTxt");
  if (!preview) return;

  if (messages.length) {
    preview.textContent = messages[messages.length - 1].text;
  } else {
    preview.textContent = `HI IM ${selectedContact.username}`;
  }
}

function openSelectedChat() {
  wrapper.style.display = "none";
  contactWrapper.style.display = "flex";

  body.style.paddingTop = "60px";
  body.style.paddingBottom = "55px";
  body.style.paddingLeft = "0px";
  body.style.paddingRight = "0px";

  contactName.textContent = selectedContact.username;
  onlineStatus.textContent = "Offline";

  displayMessages();
}

function sendMessage(event) {
  event.preventDefault();

  if (!selectedContact) return;

  const messageText = messageInput.value.trim();
  if (!messageText) return;

  const message = {
    id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
    text: messageText,
    senderId: currentUser.id == null ? "local-user" : String(currentUser.id),
    timestamp: Date.now(),
  };

  try {
    saveContactMessage(selectedContact.id, message);
    messageInput.value = "";
    displayMessages();
    messageInput.focus();
  } catch (error) {
    console.error("Could not save message:", error);
    alert("The message could not be saved on this device.");
  }
}

export function initializeChat() {
  wrapper.addEventListener("click", function (event) {
    const clickedContact = event.target.closest(".contactCard");

    if (!clickedContact) return;

    const userId = clickedContact.dataset.userId;

    selectedContact = contactList.find(function (contact) {
      return String(contact.id) === String(userId);
    });

    if (!selectedContact) return;

    openSelectedChat();
  });

  messageForm.addEventListener("submit", sendMessage);

  backBtn.addEventListener("click", function () {
    contactWrapper.style.display = "none";
    wrapper.style.display = "flex";

    body.style.paddingTop = "170px";
    body.style.paddingBottom = "55px";
    body.style.paddingLeft = "0px";
    body.style.paddingRight = "0px";

    messageInput.blur();
  });
}
