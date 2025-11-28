// Simple username and password
const USER = "student";
const PASS = "12345";

// LOGIN FUNCTION
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === USER && p === PASS) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid login!";
    }
}

// DASHBOARD ACCESS CONTROL
if (window.location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";  // redirect if not logged in
    }
}

// LOGOUT FUNCTION
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}
