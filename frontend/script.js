
const API_URL = "/api/auth";

function showLogin() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
    document.getElementById("message").textContent = "";
}

function showRegister() {
    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
    document.getElementById("message").textContent = "";
}

async function sendRequest(endpoint, data) {
    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("json");
    const result = isJson
        ? await response.json()
        : {};

    if (!response.ok) {
        throw new Error(
            result.message || result.detail || `Request failed (${response.status})`
        );
    }

    if (!isJson) {
        throw new Error("Server returned an unexpected response");
    }

    return result;
}

document.getElementById("registerForm")
.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("message");

    try {
        const result = await sendRequest("register", {
            name: document.getElementById("name").value,
            email: document.getElementById("registerEmail").value,
            password: document.getElementById("registerPassword").value
        });

        message.style.color = "green";
        message.textContent = result.message;
        this.reset();
    } catch (error) {
        message.style.color = "red";
        message.textContent = error.message;
    }
});

document.getElementById("loginForm")
.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("message");

    try {
        const result = await sendRequest("login", {
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        });

        message.style.color = "green";
        message.textContent = result.message + ", " + result.name;
        this.reset();
    } catch (error) {
        message.style.color = "red";
        message.textContent = error.message;
    }
});
