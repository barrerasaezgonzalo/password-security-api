# 🔐 Password Security API

A password security toolkit built with **Python, FastAPI, HTML, CSS, and JavaScript** to generate cryptographically secure passwords and evaluate the strength of existing ones.

🔗 **Live Application:** [Try Password Security](https://password-security-api-r0y8.onrender.com)

📚 **API Documentation (Swagger UI):** [Explore the API](https://password-security-api-r0y8.onrender.com/docs)

---

## ✨ Features

- **Secure Password Generation (`GET /generar`):** Generates cryptographically secure passwords with customizable length (6 to 64 characters), including optional numbers and special symbols.
- **Password Strength Assessment (`POST /evaluar`):** Analyzes password strength based on length, uppercase letters, lowercase letters, numbers, and symbols. Returns a strength level (`Weak`, `Medium`, `Strong`) along with actionable recommendations.
- **Interactive Web Interface:** A clean, responsive interface to generate passwords, copy them to the clipboard, and evaluate password strength.
- **Real-time Results:** Instantly displays password strength, score, and recommendations.
- **Automatic API Documentation:** Built-in Swagger UI, ready to test directly from your browser.

---

## 🛠️ Tech Stack & Technical Decisions

- **Python 3 + FastAPI:** Backend framework chosen for its performance, type safety, and automatic OpenAPI documentation generation.
- **HTML5, CSS3 & Vanilla JavaScript:** Lightweight frontend without additional frameworks or build tools.
- **`secrets` Module Instead of `random`:** Uses Python's built-in `secrets` library, specifically designed to generate cryptographically strong tokens and passwords (CSPRNG), avoiding the predictability of standard pseudo-random number generators.
- **Pydantic Validation:** Ensures strict data types and clear error responses for invalid inputs.
- **Stateless Architecture:** No passwords are stored in databases or application logs.

---

## 🔒 Privacy & Security

**Privacy First**

Your passwords are never stored in a database or intentionally logged by the application. Password generation and evaluation are performed in real time, and password data is not retained by the application after processing.

Your privacy and security come first.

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
    └── js/
        └── app.js           # Frontend logic and API integration
```

---

## 🚀 Installation & Local Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/barrerasaezgonzalo/password-security-api.git
   cd password-security-api
   ```

2. **Create a virtual environment (optional but recommended):**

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

| Method | Endpoint   | Description                   |
| ------ | ---------- | ----------------------------- |
| GET    | `/`        | Web application               |
| GET    | `/health`  | API health check              |
| GET    | `/generar` | Generate a secure password    |
| POST   | `/evaluar` | Evaluate password strength    |
| GET    | `/docs`    | Interactive API documentation |

### 1. Generate a Password (`GET /generar`)

**Optional parameters:**

| Parameter  | Default | Description             |
| ---------- | ------- | ----------------------- |
| `longitud` | 12      | Password length (6–64)  |
| `numeros`  | true    | Include numbers         |
| `simbolos` | true    | Include special symbols |

**Request:**

```bash
curl "http://127.0.0.1:8000/generar?longitud=16&numeros=true&simbolos=true"
```

**Response (`200 OK`):**

```json
{
  "password": "k9#mP2$vL8@qR4!z",
  "length": 16,
  "configuration": {
    "numbers": true,
    "symbols": true
  }
}
```

### 2. Evaluate a Password (`POST /evaluar`)

**Request:**

```bash
curl -X POST "http://127.0.0.1:8000/evaluar" \
  -H "Content-Type: application/json" \
  -d '{"password": "mypassword123"}'
```

**Response (`200 OK`):**

```json
{
  "level": "Medium",
  "score": "4/6",
  "length": 13,
  "suggestions": [
    "Add at least one uppercase letter.",
    "Add at least one special character."
  ]
}
```

---

## 🚀 Deployment

The application is deployed on **Render** as a single web service.

The FastAPI application serves both the frontend and backend, keeping everything under the same domain.

- Frontend: served through `/`
- Static assets: served through `/static`
- API endpoints: served directly by FastAPI
- Swagger documentation: available at `/docs`

<img width="1497" height="763" alt="api" src="https://github.com/user-attachments/assets/fc38e6ae-cb5b-4203-91c3-64d1c2fdedbb" />

---

## 📄 License

This project is licensed under the MIT License.
