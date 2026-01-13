import { loginAdmin } from "./api.js";

const form = document.getElementById("login-form");
const statusText = document.getElementById("login-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if(!email || !password) {
    statusText.textContent = "All fields required.";
    return;
  }

  try {
    statusText.textContent = "Logging in...";

    const data = await loginAdmin({ email, password });

    // Store JWT
    localStorage.setItem("adminToken", data.token);

    statusText.textContent = "Login successful";

    //Redirect to dashboard
    window.location.href = "dashboard.html";
  } catch (err) {
    statusText.textContent = "Invalid email or password";
    console.error(err);
  }
})