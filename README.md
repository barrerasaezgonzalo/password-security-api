# 🔐 API de Seguridad de Contraseñas

Microservicio REST desarrollado con **Python** y **FastAPI** para generar contraseñas criptográficamente seguras y auditar la fortaleza de claves existentes.

🔗 **Demo en vivo (Swagger UI):** [Probar API aquí](https://password-security-api-r0y8.onrender.com/docs)

---

## ✨ Características
- **Generación segura (`GET /generar`):** Crea contraseñas aleatorias personalizando longitud (6 a 64 caracteres), inclusión de números y símbolos especiales.
- **Auditoría de fortaleza (`POST /evaluar`):** Analiza una contraseña según estándares de seguridad (longitud, mayúsculas, minúsculas, números y símbolos) y devuelve un nivel (`Débil`, `Media`, `Fuerte`) junto con recomendaciones accionables.
- **Documentación interactiva automática:** Interfaz Swagger UI lista para probar directamente desde el navegador sin necesidad de herramientas externas.

---

## 🛠️ Stack y Decisiones Técnicas
- **Python 3 + FastAPI:** Elegido por su alto rendimiento, tipado estático y generación automática de documentación OpenAPI.
- **Módulo `secrets` en lugar de `random`:** Se utilizó la librería nativa `secrets` de Python, diseñada específicamente para generar tokens y contraseñas criptográficamente fuertes (CSPRNG), evitando la predictibilidad del generador pseudoaleatorio estándar.
- **Validación con Pydantic:** Garantiza tipos de datos estrictos y respuestas de error claras ante entradas inválidas.
- **Arquitectura *Stateless*:** No almacena ninguna contraseña en bases de datos ni logs por seguridad y privacidad.

---

## 📂 Estructura del Proyecto

    password-api/
    ├── main.py              # Lógica principal, endpoints y validación de modelos
    ├── requirements.txt     # Dependencias del proyecto
    └── README.md            # Documentación

---

## 🚀 Instalación y Ejecución Local

1. **Clona el repositorio:**

       git clone https://github.com/barrerasaezgonzalo/password-security-api
       cd password-api

2. **Crea un entorno virtual (opcional pero recomendado):**

       python -m venv venv
       source venv/bin/activate  # En Windows: venv\Scripts\activate

3. **Instala las dependencias:**

       pip install -r requirements.txt

4. **Levanta el servidor:**

       uvicorn main:app --reload

5. **Explora la API:** Abre `http://127.0.0` en tu navegador.

---

## 📡 Ejemplos de Uso

### 1. Generar una contraseña (`GET /generar`)
**Petición:**

    curl -X GET "http://127.0.0"

**Respuesta (`200 OK`):**

    {
      "password": "k9#mP2$vL8@qR4!z",
      "longitud": 16,
      "configuracion": {
        "numeros": true,
        "simbolos": true
      }
    }

### 2. Evaluar una contraseña (`POST /evaluar`)
**Petición:**

    curl -X POST "http://127.0.0" \
      -H "Content-Type: application/json" \
      -d '{"password": "mipassword123"}'

**Respuesta (`200 OK`):**

    {
      "nivel": "Media",
      "puntaje": "4/6",
      "longitud": 13,
      "sugerencias": [
        "Agrega al menos una letra mayúscula.",
        "Añade al menos un símbolo especial."
      ]
    }

---

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.
