
const API_URL = "http://127.0.0.1:8000";

// Password Generator elements
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const numbersInput = document.getElementById("numbers");
const symbolsInput = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const generatedResult = document.getElementById("generatedResult");
const generatedPassword = document.getElementById("generatedPassword");
const generatedInfo = document.getElementById("generatedInfo");
const copyBtn = document.getElementById("copyBtn");

// Password Auditor elements
const passwordInput = document.getElementById("passwordInput");
const evaluateBtn = document.getElementById("evaluateBtn");
const evaluationResult = document.getElementById("evaluationResult");
const togglePassword = document.getElementById("togglePassword");

const strengthLevel = document.getElementById("strengthLevel");
const strengthScore = document.getElementById("strengthScore");
const strengthBar = document.getElementById("strengthBar");
const suggestionsList = document.getElementById("suggestionsList");

// Passphrase Generator elements
const wordCountInput = document.getElementById("wordCount");
const separatorInput = document.getElementById("separator");
const phraseNumbersInput = document.getElementById("phraseNumbers");
const generatePhraseBtn = document.getElementById("generatePhraseBtn");
const phraseResult = document.getElementById("phraseResult");
const generatedPhrase = document.getElementById("generatedPhrase");
const phraseInfo = document.getElementById("phraseInfo");
const copyPhraseBtn = document.getElementById("copyPhraseBtn");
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

    if (data.nivel === "Weak" || data.nivel === "Débil") {
      strengthBar.classList.add("weak");
    } else if (data.nivel === "Medium" || data.nivel === "Media") {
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

// Generate passphrase
generatePhraseBtn.addEventListener("click", async () => {
  console.log("Generating passphrase...");
  const params = new URLSearchParams({
    cantidad: wordCountInput.value,
    separador: separatorInput.value,
    numeros: phraseNumbersInput.checked,
  });

  generatePhraseBtn.disabled = true;
  generatePhraseBtn.textContent = "Generating...";

  try {
    const response = await fetch(`${API_URL}/frase?${params}`);

    if (!response.ok) {
      throw new Error("Could not generate passphrase.");
    }

    const data = await response.json();

    generatedPhrase.textContent = data.frase;
    phraseInfo.textContent = `${data.cantidad_palabras} words · Separator: ${data.separador}`;

    phraseResult.classList.remove("hidden");
  } catch (error) {
    alert(error.message || "Something went wrong.");
  } finally {
    generatePhraseBtn.disabled = false;
    generatePhraseBtn.textContent = "Generate Passphrase";
  }
});

// Copy passphrase
copyPhraseBtn.addEventListener("click", async () => {
  const phrase = generatedPhrase.textContent;

  if (!phrase) return;

  try {
    await navigator.clipboard.writeText(phrase);
    copyPhraseBtn.textContent = "Copied!";

    setTimeout(() => {
      copyPhraseBtn.textContent = "Copy";
    }, 1500);
  } catch {
    alert("Could not copy passphrase.");
  }
});



// Security Analyzer
const analyzerPassword = document.getElementById("analyzerPassword");
const toggleAnalyzerPassword = document.getElementById("toggleAnalyzerPassword");
const analyzeBtn = document.getElementById("analyzeBtn");
const analyzerResult = document.getElementById("analyzerResult");
const analyzerLevel = document.getElementById("analyzerLevel");
const analyzerEntropy = document.getElementById("analyzerEntropy");
const crackingTime = document.getElementById("crackingTime");
const analyzerAssumptions = document.getElementById("analyzerAssumptions");
const entropyBar = document.getElementById("entropyBar");

toggleAnalyzerPassword.addEventListener("click", () => {
  const isPassword = analyzerPassword.type === "password";

  analyzerPassword.type = isPassword ? "text" : "password";
  toggleAnalyzerPassword.textContent = isPassword ? "Hide" : "Show";
});

analyzeBtn.addEventListener("click", async () => {
  const password = analyzerPassword.value;

  if (!password.trim()) {
    analyzerPassword.focus();
    return;
  }

  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";

  try {
    const response = await fetch(`${API_URL}/analizar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });

    if (!response.ok) {
      throw new Error("Could not analyze password.");
    }

    const data = await response.json();

    analyzerLevel.textContent = data.security_level;
    analyzerEntropy.textContent = `${data.entropy_bits} bits`;
    const entropyPercentage = Math.min(
  (data.entropy_bits / 128) * 100,
  100
);

entropyBar.style.width = `${entropyPercentage}%`;
    crackingTime.textContent = data.estimated_cracking_time;
    analyzerAssumptions.textContent = data.assumptions;

    analyzerResult.classList.remove("hidden");
  } catch (error) {
    alert(error.message || "Something went wrong.");
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze Security";
  }
});
