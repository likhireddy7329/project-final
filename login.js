const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");

function getStoredUser() {
  const raw = localStorage.getItem("sc_user");
  return raw ? JSON.parse(raw) : null;
}

// If already logged in, go straight to portal
const existingSession = localStorage.getItem("sc_currentUserEmail");
if (existingSession) {
  window.location.href = "index.html";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginError.textContent = "";

  const email = loginEmail.value.trim().toLowerCase();
  const password = loginPassword.value;

  const storedUser = getStoredUser();
  if (!storedUser) {
    loginError.textContent = "No user found. Please sign up first.";
    return;
  }

  if (storedUser.email === email && storedUser.password === password) {
    localStorage.setItem("sc_currentUserEmail", storedUser.email);
    window.location.href = "index.html";
  } else {
    loginError.textContent = "Invalid email or password.";
  }
});