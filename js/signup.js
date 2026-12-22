
const form = document.querySelector("#form");
const signupMessage = document.querySelector("#signupError");
const username = document.querySelector("#username");
const useremail = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const eyeOneBtn = document.querySelector("#eyeOneBtn");
const eyeTwoBtn = document.querySelector("#eyeTwoBtn");
const eyeOne = document.querySelector("#eyeOne");
const eyeTwo = document.querySelector("#eyeTwo");

// PASSWORD VISIBILITY
eyeOneBtn.onclick = function () {
  if (password.type === "password") {
    password.type = "text";
    eyeOne.innerHTML = icons.eyeOff;
  } else {
    password.type = "password";
    eyeOne.innerHTML = icons.eyeOn;
  }
};

eyeTwoBtn.onclick = function () {
  if (confirmPassword.type === "password") {
    confirmPassword.type = "text";
    eyeTwo.innerHTML = icons.eyeOff;
  } else {
    confirmPassword.type = "password";
    eyeTwo.innerHTML = icons.eyeOn;
  }
};

// PASSWORD MATCHING
password.addEventListener("input", checkPassword);
confirmPassword.addEventListener("input", checkPassword);

function checkPassword() {
  if (
    password.value !== "" &&
    confirmPassword.value !== "" &&
    password.value !== confirmPassword.value
  ) {
    confirmPassword.style.borderColor = "#E53935";
  } else {
    confirmPassword.style.borderColor = "#7189E8";
  }
}

// INPUT RESTRICTIONS
username.addEventListener("input", function () {
  this.value = this.value.replace(/\s/g, "");
});

useremail.addEventListener("input", function () {
  this.value = this.value.trimStart();
});

password.addEventListener("input", function () {
  this.value = this.value.trimStart();
});

confirmPassword.addEventListener("input", function () {
  this.value = this.value.trimStart();
});

// FORM SUBMISSION
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const userName = username.value.trim();
  const userEmail = useremail.value.trim();
  const _password = password.value;
  const _confirmPassword = confirmPassword.value;

  if (userName.length < 3) {
    signupMessage.style.display = "block";
    signupMessage.textContent =
      "Username must have at least 3 characters.";
    return;
  }

  if (_password !== _confirmPassword) {
    signupMessage.style.display = "block";
    signupMessage.textContent = "Passwords do not match.";
    return;
  }

  if (_password.length < 8) {
    signupMessage.style.display = "block";
    signupMessage.textContent =
      "Password must have at least 8 characters.";
    return;
  }

  signupMessage.style.display = "none";

  const signupData = {
    username: userName,
    email: userEmail,
    password: _password
  };

  try {
    const response = await fetch(
      "https://delta-chat-backend2.onrender.com/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signupData)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Signup failed.");
    }

    alert("ACCOUNT CREATED SUCCESSFULLY");
    window.location.href = "signin.html";

  } catch (error) {
    console.error("SIGNUP ERROR:", error);

    signupMessage.style.display = "block";
    signupMessage.textContent =
      error.message || "Unable to connect to the server.";
  }
});
