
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
