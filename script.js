function checkPassword() {
  let password = document.getElementById("password").value;
  let strengthText = document.getElementById("strength");
  let bar = document.getElementById("strength-bar");

  let strength = 0;

  // Rules
  let hasLength = password.length >= 8;
  let hasUpper = /[A-Z]/.test(password);
  let hasNumber = /[0-9]/.test(password);
  let hasSpecial = /[^A-Za-z0-9]/.test(password);

  // Update rules UI
  document.getElementById("length").style.color = hasLength ? "green" : "red";
  document.getElementById("uppercase").style.color = hasUpper ? "green" : "red";
  document.getElementById("number").style.color = hasNumber ? "green" : "red";
  document.getElementById("special").style.color = hasSpecial ? "green" : "red";

  // Strength count
  if (hasLength) strength++;
  if (hasUpper) strength++;
  if (hasNumber) strength++;
  if (hasSpecial) strength++;

  // Strength UI
  if (strength <= 1) {
    strengthText.innerHTML = "Weak";
    strengthText.style.color = "red";
    bar.style.width = "25%";
    bar.style.background = "red";
  } 
  else if (strength <= 3) {
    strengthText.innerHTML = "Medium";
    strengthText.style.color = "orange";
    bar.style.width = "60%";
    bar.style.background = "orange";
  } 
  else {
    strengthText.innerHTML = "Strong";
    strengthText.style.color = "green";
    bar.style.width = "100%";
    bar.style.background = "green";
  }

  // Suggestions
  let suggestions = [];

  if (!hasLength) suggestions.push("Use at least 8 characters");
  if (!hasUpper) suggestions.push("Add uppercase letter");
  if (!hasNumber) suggestions.push("Include a number");
  if (!hasSpecial) suggestions.push("Use special character");

  document.getElementById("suggestions").innerHTML =
    suggestions.length > 0 ? suggestions.join("<br>") : "Great password!";
}

// Toggle Password
function togglePassword() {
  let input = document.getElementById("password");
  input.type = input.type === "password" ? "text" : "password";
}

// Copy Password
function copyPassword() {
  let input = document.getElementById("password");
  input.select();
  document.execCommand("copy");
  alert("Password copied!");
}

// Generate Password
function generatePassword() {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";

  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  document.getElementById("password").value = password;
  checkPassword();
}