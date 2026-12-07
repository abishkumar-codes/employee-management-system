const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");
const registerButton = document.getElementById("registerButton");

registerForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("registerUsername").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Check whether passwords match
    if (password !== confirmPassword) {
        registerMessage.innerText = "Passwords do not match!";
        registerMessage.style.color = "red";
        return;
    }

    registerButton.disabled = true;
    registerButton.innerText = "Registering...";
    registerMessage.innerText = "";

    try {
        const response = await fetch("/api/users/register", {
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

        const data = responseText ? JSON.parse(responseText) : {};

        if (!response.ok) {
            throw new Error(data.message || data.error || "Registration failed!");
        }

        registerMessage.innerText = "Registration successful! Please login.";
        registerMessage.style.color = "green";

        registerForm.reset();

    } catch (error) {
        registerMessage.innerText = error.message;
        registerMessage.style.color = "red";

    } finally {
        registerButton.disabled = false;
        registerButton.innerText = "Register";
    }
});