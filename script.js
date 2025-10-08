const passwordDisplay = document.getElementById("passwordDisplay");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const strengthIndicator = document.getElementById("strengthIndicator");
const generateBtn = document.getElementById("generateBtn");
const regenerateBtn = document.getElementById("regenerateBtn");
const copyBtn = document.getElementById("copyBtn");

// Update length value in real-time
lengthRange.addEventListener("input", () => {
  lengthValue.textContent = lengthRange.value;
  generatePassword(); // live preview
});

// Character sets
const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet = "abcdefghijklmnopqrstuvwxyz";
const numberSet = "0123456789";
const symbolSet = "!@#$%^&*()_+{}[]<>?/|";

// Random character helper
function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

// Generate password
function generatePassword() {
  let charset = "";
  let password = "";

  let checks = [];
  if (uppercase.checked) { charset += upperSet; checks.push(upperSet); }
  if (lowercase.checked) { charset += lowerSet; checks.push(lowerSet); }
  if (numbers.checked) { charset += numberSet; checks.push(numberSet); }
  if (symbols.checked) { charset += symbolSet; checks.push(symbolSet); }

  if (charset === "") {
    passwordDisplay.value = "";
    strengthIndicator.style.background = "gray";
    return;
  }

  // Guarantee at least one from each selected
  checks.forEach(set => password += getRandomChar(set));

  // Fill the rest
  while (password.length < lengthRange.value) {
    password += getRandomChar(charset);
  }

  // Shuffle for randomness
  password = password.split('').sort(() => Math.random() - 0.5).join('');

  passwordDisplay.value = password;
  updateStrength(password);
}

// Update password strength
function updateStrength(password) {
  let strength = 0;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 1) {
    strengthIndicator.style.background = "red";
  } else if (strength === 2) {
    strengthIndicator.style.background = "orange";
  } else if (strength === 3) {
    strengthIndicator.style.background = "yellow";
  } else {
    strengthIndicator.style.background = "limegreen";
  }
}

// Copy password with tooltip feedback
copyBtn.addEventListener("click", () => {
  if (passwordDisplay.value === "") return;
  navigator.clipboard.writeText(passwordDisplay.value);

  // temporarily change to checkmark
  copyBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="limegreen" viewBox="0 0 24 24">
      <path d="M20.285 2l-11.285 11.293-5.285-5.293-3.715 3.707 9 9 15-15z"/>
    </svg>
  `;

  setTimeout(() => {
    copyBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 18H8V7h11v16z"/>
      </svg>
    `;
  }, 1000);
});


// Buttons
generateBtn.addEventListener("click", generatePassword);
regenerateBtn.addEventListener("click", generatePassword);

// Generate initial password
generatePassword();
