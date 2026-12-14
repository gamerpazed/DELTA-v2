const form = document.querySelector("#form");
const _email = document.querySelector("#email");
const _password = document.querySelector("#password");
const signinMessage = document.querySelector("#signupError");
const eyeOneBtn = document.querySelector("#eyeOneBtn");
const eyeOne = document.querySelector("#eyeOne");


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

// FORM SUBMISSION TO SERVER
form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const userEmail = _email.value;
  const password = _password.value;
  const signinData = {
    email: userEmail,
    password,
  };
  try {
    const response = await fetch("https://delta-chat-backend2.onrender.com/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signinData),
    });
    const result = await response.json();
    console.log(result); // TESTING
    if (!response.ok) {
      throw new Error(result.message || "Signin failed");
    }
    // GET USER DETAILS FROM SERVER
    const userDetails = result.user;

    // SAVE USER DATA
    localStorage.setItem("currentUser", JSON.stringify(userDetails));

    // OPEN DELTA
    window.location.href = "main.html";
  } catch (error) {
    console.error("Signin error:", error);
    signinMessage.style.display = "block";
    signinMessage.textContent = error.message;
  }
});
