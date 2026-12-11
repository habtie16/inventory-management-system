// auth.js - login, logout, and page protection

// Pages that anyone can open without logging in
const PUBLIC_PAGES = ["", "index.html", "login.html", "about.html", "contact.html"];

function currentPage() {
  return window.location.pathname.split("/").pop();
}

// If the page is private and nobody is logged in, go to the login page
function requireLogin() {
  if (!PUBLIC_PAGES.includes(currentPage()) && getSession() === null) {
    window.location.href = "login.html";
  }
}
requireLogin();

// ----- Login form -----
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const error = document.getElementById("loginError");

    if (username.length < 3 || password.length < 4 || role === "") {
      error.textContent = "Please fill in all fields correctly.";
      return;
    }

    const user = DEMO_USERS.find(function (u) {
      return u.username === username && u.password === password && u.role === role;
    });

    if (!user) {
      error.textContent = "Wrong username, password or role.";
      return;
    }

    saveSession({ username: user.username, role: user.role });
    window.location.href = "dashboard.html";
  });
}

// ----- Logout button -----
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function (event) {
    event.preventDefault();
    clearSession();
    window.location.href = "login.html";
  });
}
