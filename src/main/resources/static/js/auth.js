
const loginForm = document.getElementById("loginForm");

const loginMessage = document.getElementById("loginMessage");

const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.innerText = "Logging in...";

    loginMessage.innerText = "";

    try {

        const response = await fetch("/api/users/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })

        });

		const responseText = await response.text();

		console.log("Backend Response:", responseText);

		const data = JSON.parse(responseText);

        if (!response.ok) {
            throw new Error("Invalid username or password");
        }

        localStorage.setItem("token", data.token);
		// Decode JWT Token
		const payload = JSON.parse(atob(data.token.split(".")[1]));

		// Store User Role
		localStorage.setItem("role", payload.role);

        loginMessage.innerText = "Login successful!";

        loginMessage.style.color = "green";

        window.location.href = "dashboard.html";

    } catch (error) {

        loginMessage.innerText = error.message;

        loginMessage.style.color = "red";

    } finally {

        loginButton.disabled = false;

        loginButton.innerText = "Login";

    }

});
