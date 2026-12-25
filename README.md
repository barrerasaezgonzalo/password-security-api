# 🔐 Password Security API

A password security toolkit built with **Python, FastAPI, HTML, CSS, and JavaScript** to generate secure passwords and passphrases, evaluate password strength, and analyze password entropy.

🔗 **Live Application:** [Try Password Security](https://password-security-api-r0y8.onrender.com)

📚 **API Documentation (Swagger UI):** [Explore the API](https://password-security-api-r0y8.onrender.com/docs)

---

## ✨ Features

- **Password Generator (`GET /generar`):** Generates cryptographically secure passwords with customizable length (6–64 characters), optional numbers, and special symbols.
- **Password Strength Assessment (`POST /evaluar`):** Evaluates passwords based on length, uppercase and lowercase letters, numbers, and special characters. Returns a security level, score, and actionable recommendations.
- **Passphrase Generator (`GET /frase`):** Creates memorable passphrases using randomly selected words, customizable word count (8–12), separators, and an optional number.
- **Security Analyzer (`POST /analizar`):** Estimates password entropy in bits, security level, and theoretical cracking time.
- **Interactive Web Interface:** A clean, responsive interface to generate passwords and passphrases, copy results, and analyze password security.
- **Real-time Results:** Displays security scores, entropy, recommendations, and estimated cracking times.
- **Automatic API Documentation:** Built-in Swagger UI, available directly through the browser.

---

## 🛠️ Tech Stack & Technical Decisions

- **Python 3 + FastAPI:** Backend framework chosen for its performance, type safety, and automatic OpenAPI documentation.
- **HTML5, CSS3 & Vanilla JavaScript:** Lightweight frontend without additional frameworks or build tools.
- **Python `secrets` Module:** Uses cryptographically secure random selection instead of the standard `random` module.
- **Pydantic Validation:** Validates incoming request data and provides structured error responses.
- **Stateless Architecture:** Passwords are not stored in a database by the application.

---

## 🔒 Privacy & Security

**Privacy First**

Passwords are processed in real time and are not stored in a database by the application.

The password generation and evaluation tools do not require user accounts or persistent storage.

**Security Analyzer Disclaimer:** Entropy and cracking-time values are theoretical estimates based on character-set assumptions and an estimated number of guesses per second. Actual cracking difficulty depends on password patterns, attack methods, hardware, and hashing algorithms.

---

## 📂 Project Structure

```text
password-security-api/
├── main.py                  # FastAPI application and API endpoints
├── requirements.txt         # Python dependencies
├── README.md                # Project documentation
│
├── templates/
│   └── index.html           # Main web interface
│
└── static/
    ├── css/
    │   └── styles.css       # Application styles
    │
    ├── js/
    │   └── app.js           # Frontend logic and API integration
    │
    └── img/                  # Images and favicon
```

---

## 🚀 Installation & Local Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/barrerasaezgonzalo/password-security-api.git
   cd password-security-api
   ```

2. **Create a virtual environment:**

   ```bash
   python -m venv venv
   ```

   Activate it:

   ```bash
   # Linux / macOS
   source venv/bin/activate

   # Windows
   venv\Scripts\activate
   ```

3. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Start the development server:**

   ```bash
   python -m uvicorn main:app --reload
   ```

5. **Open the application:**

   - Web interface: `http://127.0.0.1:8000`
   - API documentation: `http://127.0.0.1:8000/docs`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Web application |
| GET | `/health` | API health check |
| GET | `/generar` | Generate a secure password |
| POST | `/evaluar` | Evaluate password strength |
| GET | `/frase` | Generate a secure passphrase |
| POST | `/analizar` | Analyze password entropy and estimated cracking time |
| GET | `/docs` | Interactive API documentation |

### 1. Generate a Password (`GET /generar`)

**Optional parameters:**

| Parameter | Default | Description |
|---|---:|---|
| `longitud` | 12 | Password length (6–64) |
| `numeros` | true | Include numbers |
| `simbolos` | true | Include special symbols |

**Request:**

```bash
curl "http://127.0.0.1:8000/generar?longitud=16&numeros=true&simbolos=true"
```

**Response (`200 OK`):**

```json
{
  "password": "k9#mP2$vL8@qR4!z",
  "longitud": 16,
  "configuracion": {
    "numeros": true,
    "simbolos": true
  }
}
```

### 2. Evaluate Password Strength (`POST /evaluar`)

**Request:**

```bash
curl -X POST "http://127.0.0.1:8000/evaluar" \
  -H "Content-Type: application/json" \
  -d '{"password": "mypassword123"}'
```

**Response (`200 OK`):**

```json
{
  "nivel": "Medium",
  "puntaje": "4/6",
  "longitud": 13,
  "sugerencias": [
    "Add at least one uppercase letter.",
    "Add at least one special character."
  ]
}
```

### 3. Generate a Passphrase (`GET /frase`)

**Optional parameters:**

| Parameter | Default | Description |
|---|---|---|
| `cantidad` | 10 | Number of words (8–12) |
| `separador` | `-` | Word separator |
| `numeros` | true | Append a random number |

**Request:**

```bash
curl "http://127.0.0.1:8000/frase?cantidad=10&separador=-&numeros=true"
```

**Response (`200 OK`):**

```json
{
  "frase": "crystal-pencil-dragon-bridge-silver-rocket-butter-cloud-picnic-forest8",
  "cantidad_palabras": 10,
  "separador": "-",
  "numeros": true
}
```

### 4. Analyze Password Security (`POST /analizar`)

Analyzes password entropy and estimates theoretical cracking time based on the detected character set.

**Request:**

```bash
curl -X POST "http://127.0.0.1:8000/analizar" \
  -H "Content-Type: application/json" \
  -d '{"password": "MySecurePassword123!"}'
```

**Response (`200 OK`):**

```json
{
  "length": 20,
  "entropy_bits": 123.0,
  "estimated_cracking_time": "Example estimate",
  "security_level": "Very Strong",
  "assumptions": "Estimated at 10 billion guesses per second, exhaustive search."
}
```

*Note: The response values above are illustrative. Actual results depend on the password submitted.*

---

## 🚀 Deployment

The application is deployed on **Render** as a single web service.

FastAPI serves both the frontend and backend under the same domain:

- **Frontend:** Served through `/`
- **Static assets:** Served through `/static`
- **API endpoints:** Served directly by FastAPI
- **Swagger documentation:** Available at `/docs`

<img alt="api" src="https://github.com/user-attachments/assets/fc38e6ae-cb5b-4203-91c3-64d1c2fdedbb" />

---

## 📄 License

This project is licensed under the MIT License.