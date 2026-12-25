const API_URL = "";

// Elements
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const numbersInput = document.getElementById("numbers");
const symbolsInput = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const generatedResult = document.getElementById("generatedResult");
const generatedPassword = document.getElementById("generatedPassword");
const generatedInfo = document.getElementById("generatedInfo");
const copyBtn = document.getElementById("copyBtn");

const passwordInput = document.getElementById("passwordInput");
const evaluateBtn = document.getElementById("evaluateBtn");
const evaluationResult = document.getElementById("evaluationResult");
const togglePassword = document.getElementById("togglePassword");

const strengthLevel = document.getElementById("strengthLevel");
const strengthScore = document.getElementById("strengthScore");
const strengthBar = document.getElementById("strengthBar");
const suggestionsList = document.getElementById("suggestionsList");

// Password length
lengthInput.addEventListener("input", () => {
  lengthValue.textContent = lengthInput.value;
});

// Generate password
generateBtn.addEventListener("click", async () => {
  const params = new URLSearchParams({
    longitud: lengthInput.value,
    numeros: numbersInput.checked,
    simbolos: symbolsInput.checked,
  });

  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  try {
    const response = await fetch(`${API_URL}/generar?${params}`);

    if (!response.ok) {
      throw new Error("Could not generate password.");
    }

    const data = await response.json();

    generatedPassword.textContent = data.password;
    generatedInfo.textContent = `${data.longitud} characters · Numbers: ${data.configuracion.numeros ? "Yes" : "No"} · Symbols: ${data.configuracion.simbolos ? "Yes" : "No"}`;

    generatedResult.classList.remove("hidden");
  } catch (error) {
    alert(error.message || "Something went wrong.");
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate Password";
  }
});

// Copy generated password
copyBtn.addEventListener("click", async () => {
  const password = generatedPassword.textContent;

  if (!password) return;

  try {
    await navigator.clipboard.writeText(password);
    copyBtn.textContent = "Copied!";

    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1500);
  } catch {
    alert("Could not copy password.");
  }
});

// Show / hide password
togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "Hide" : "Show";
});

// Evaluate password
evaluateBtn.addEventListener("click", async () => {
  const password = passwordInput.value;

  if (!password.trim()) {
    passwordInput.focus();
    return;
  }

  evaluateBtn.disabled = true;
  evaluateBtn.textContent = "Evaluating...";

  try {
    const response = await fetch(`${API_URL}/evaluar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });

    if (!response.ok) {
      throw new Error("Could not evaluate password.");
    }

    const data = await response.json();

    strengthLevel.textContent = data.nivel;
    strengthScore.textContent = data.puntaje;

    const score = Number(data.puntaje.split("/")[0]);
    const percentage = (score / 6) * 100;

    strengthBar.style.width = `${percentage}%`;
    strengthBar.className = "progress-bar";

    if (data.nivel === "Débil") {
      strengthBar.classList.add("weak");
    } else if (data.nivel === "Media") {
      strengthBar.classList.add("medium");
    }

    suggestionsList.replaceChildren();

    data.sugerencias.forEach((suggestion) => {
      const item = document.createElement("li");
      item.textContent = suggestion;
      suggestionsList.appendChild(item);
    });

    evaluationResult.classList.remove("hidden");
  } catch (error) {
    alert(error.message || "Something went wrong.");
  } finally {
    evaluateBtn.disabled = false;
    evaluateBtn.textContent = "Evaluate Password";
  }
});
