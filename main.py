
import secrets
import string
from pathlib import Path

from fastapi import FastAPI, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Password Security API",
    description="Microservice for generating secure passwords and auditing their strength.",
    version="1.0.0"
)

app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "static"),
    name="static"
)


class PasswordRequest(BaseModel):
    password: str = Field(..., min_length=1, description="Password to evaluate")

WORDS = [
    "apple", "bridge", "cloud", "river", "forest", "coffee",
    "planet", "window", "garden", "silver", "ocean", "mountain",
    "orange", "shadow", "thunder", "winter", "summer", "morning",
    "rocket", "pencil", "castle", "island", "purple", "sunset",
    "diamond", "breeze", "meadow", "falcon", "harbor", "crystal",
    "velvet", "copper", "marble", "sunshine", "rainbow", "turtle",
    "whisper", "lantern", "compass", "journey", "blanket", "candle",
    "horizon", "picnic", "planet", "puzzle", "rocket", "sailor",
    "butter", "cherry", "dragon", "eagle", "flower", "guitar",
    "hammer", "jungle", "kitten", "lemon", "mirror", "needle",
    "pocket", "rabbit", "silver", "ticket", "umbrella", "volcano"
]

@app.get("/", include_in_schema=False)
def inicio():
    return FileResponse(BASE_DIR / "templates" / "index.html")

@app.get("/health", tags=["Estado"])
def health():
    return {"mensaje": "API is running"}

@app.get("/generar", tags=["Generador"])
def generar_password(
    longitud: int = Query(12, ge=6, le=64),
    numeros: bool = Query(True),
    simbolos: bool = Query(True)
):
    caracteres = string.ascii_letters

    if numeros:
        caracteres += string.digits

    if simbolos:
        caracteres += "!@#$%^&*()-_=+"

    password = "".join(
        secrets.choice(caracteres) for _ in range(longitud)
    )

    return {
        "password": password,
        "longitud": longitud,
        "configuracion": {
            "numeros": numeros,
            "simbolos": simbolos
        }
    }


@app.post("/evaluar", tags=["Auditoría"])
def evaluar_password(datos: PasswordRequest):
    pwd = datos.password
    sugerencias = []
    puntaje = 0

    if len(pwd) >= 12:
        puntaje += 2
    elif len(pwd) >= 8:
        puntaje += 1
    else:
        sugerencias.append("Increase the password length to at least 12 characters.")

    if any(c.islower() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Add at least one lowercase letter.")

    if any(c.isupper() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Add at least one uppercase letter.")

    if any(c.isdigit() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Include at least one number.")

    if any(c in "!@#$%^&*()-_=+[]{}|;:,.<>?/" for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Add at least one special character.")

    if puntaje >= 5:
        nivel = "Strong"
    elif puntaje >= 3:
        nivel = "Medium"
    else:
        nivel = "Weak"

    return {
        "nivel": nivel,
        "puntaje": f"{puntaje}/6",
        "longitud": len(pwd),
        "sugerencias": sugerencias if sugerencias else [
            "¡Excellent! Your password meets all the recommendations."
        ]
    }

@app.get("/frase", tags=["Generador"])
def generar_frase(
    cantidad: int = Query(10, ge=8, le=12),
    separador: str = Query("-"),
    numeros: bool = Query(True)
):
    palabras = secrets.SystemRandom().sample(WORDS, cantidad)
    frase = separador.join(palabras)

    if numeros:
        frase += str(secrets.randbelow(10))

    return {
        "frase": frase,
        "cantidad_palabras": cantidad,
        "separador": separador,
        "numeros": numeros
    }


@app.post("/analizar", tags=["Security Analyzer"])
def analizar_password(datos: PasswordRequest):
    pwd = datos.password

    charset = 0

    if any(c.islower() for c in pwd):
        charset += 26
    if any(c.isupper() for c in pwd):
        charset += 26
    if any(c.isdigit() for c in pwd):
        charset += 10
    if any(c in string.punctuation for c in pwd):
        charset += 32

    import math

    entropia = (
        len(pwd) * math.log2(charset)
        if charset > 0 else 0
    )

    intentos_por_segundo = 10**10
    segundos = (2 ** entropia) / (2 * intentos_por_segundo)

    if segundos < 60:
        tiempo = "Less than a minute"
    elif segundos < 3600:
        tiempo = f"{segundos / 60:.1f} minutes"
    elif segundos < 86400:
        tiempo = f"{segundos / 3600:.1f} hours"
    elif segundos < 31536000:
        tiempo = f"{segundos / 86400:.1f} days"
    else:
        tiempo = f"{segundos / 31536000:.1f} years"

    return {
        "length": len(pwd),
        "entropy_bits": round(entropia, 2),
        "estimated_cracking_time": tiempo,
        "security_level": (
            "Very Strong" if entropia >= 80
            else "Strong" if entropia >= 60
            else "Medium" if entropia >= 40
            else "Weak"
        ),
        "assumptions": "Estimated at 10 billion guesses per second, exhaustive search."
    }
