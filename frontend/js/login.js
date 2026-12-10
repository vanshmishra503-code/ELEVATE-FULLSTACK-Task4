// login.js - fake admin login (the real one comes with the backend)

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";

if (isAdminLoggedIn()) {
  window.location.replace("../applications/index.html");
}

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearFieldErrors(loginForm);
  loginMessage.textContent = "";

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username) showFieldError("username", "Enter your username.");
  if (!password) showFieldError("password", "Enter your password.");

  if (!username || !password) {
    focusFirstError(loginForm);
    return;
  }

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    try {
      sessionStorage.setItem(ADMIN_FLAG, "yes");
    } catch (err) { /* ignore */ }
    window.location.href = "../applications/index.html";
  } else {
    loginMessage.textContent = "Wrong username or password. Please try again.";
  }
});
