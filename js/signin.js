const API_URL = "https://delta-chat-backend1.onrender.com";

const form = document.querySelector("#form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const signupError = document.querySelector("#signupError");

const eyeOneBtn = document.querySelector("#eyeOneBtn");
const eyeOne = document.querySelector("#eyeOne");


/*---------- PASSWORD VISIBILITY ----------*/

eyeOneBtn.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        eyeOne.src = "images/eye-on.svg";
    } else {
        password.type = "password";
        eyeOne.src = "images/eye-off.svg";
    }

});


/*---------- SIGN IN ----------*/

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    signupError.textContent = "";

    const signinData = {
        email: email.value.trim(),
        password: password.value
    };

    try {

        const response = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify(signinData)

        });


        // Read the response as text first.
        const responseText = await response.text();

        console.log("Server response:", response.status, responseText);


        // Convert the response to JSON.
        let result;

        try {
            result = JSON.parse(responseText);
        } catch (error) {
            throw new Error(
                "The server returned an empty or invalid response."
            );
        }


        // Check whether sign-in was successful.
        if (!response.ok || !result.success) {

            signupError.textContent =
                result.message || "Sign in failed.";

            return;
        }


        // Save the logged-in user.
        localStorage.setItem(
            "currentUser",
            JSON.stringify(result.user)
        );


        // Open the main page.
        window.location.href = "main.html";


    } catch (error) {

        console.error("Sign in error:", error);

        signupError.textContent = error.message;

    }

});