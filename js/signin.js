
const form = document.querySelector("#form");
const _email = document.querySelector("#email");
const _password = document.querySelector("#password");
const signinMessage = document.querySelector("#signupError");
const eyeOneBtn = document.querySelector("#eyeOneBtn");
const eyeOne = document.querySelector("#eyeOne");

const API_URL = "https://delta-v2-ty3y.onrender.com";

// PASSWORD VISIBILITY
eyeOneBtn.onclick = function () {
  if (_password.type === "password") {
    _password.type = "text";
    eyeOne.innerHTML = icons.eyeOff;
  } else {
    _password.type = "password";
    eyeOne.innerHTML = icons.eyeOn;
  }
};

// FORM SUBMISSION
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const userEmail = _email.value.trim();
  const password = _password.value;

  if (!userEmail || !password) {
    signinMessage.style.display = "block";
    signinMessage.textContent = "Please fill in all fields.";
    return;
  }

  const signinData = {
    email: userEmail,
    password: password
  };

  signinMessage.style.display = "none";

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(signinData)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Signin failed.");
    }

    const userDetails = result.user;

    localStorage.setItem(
      "currentUser",
      JSON.stringify(userDetails)
    );

    window.location.href = "main.html";

  } catch (error) {
    console.error("Signin error:", error);

    signinMessage.style.display = "block";
    signinMessage.textContent =
      error.message || "Unable to connect to the server.";
  }
});