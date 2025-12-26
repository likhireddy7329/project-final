const signupForm = document.getElementById("signupForm");
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupError = document.getElementById("signupError");

function saveUser(user) {
  localStorage.setItem("sc_user", JSON.stringify(user));
}

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  signupError.textContent = "";

  const name = signupName.value.trim();
  const email = signupEmail.value.trim().toLowerCase();
  const password = signupPassword.value;

  if (!name || !email || !password) {
    signupError.textContent = "All fields are required.";
    return;
  }
  if (password.length < 6) {
    signupError.textContent = "Password must be at least 6 characters.";
    return;
  }

  const user = { name, email, password };
  saveUser(user);

  alert("Sign up successful! Please log in.");
  window.location.href = "login.html";
});