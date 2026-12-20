import secrets
import string
from fastapi import FastAPI, Query
from pydantic import BaseModel, Field

app = FastAPI(
    title="API de Seguridad de Contraseñas",
    description="Microservicio para generar contraseñas criptográficamente seguras y auditar su fortaleza.",
    version="1.0.0"
)

class PasswordRequest(BaseModel):
    password: str = Field(..., min_length=1, description="Contraseña a evaluar")

@app.get("/", tags=["Estado"])
def inicio():
    return {
        "mensaje": "API activa",
        "documentacion": "Visita /docs para probar los endpoints"
    }

@app.get("/generar", tags=["Generador"])
def generar_password(
    longitud: int = Query(12, ge=6, le=64, description="Cantidad de caracteres (6 a 64)"),
    numeros: bool = Query(True, description="Incluir dígitos (0-9)"),
    simbolos: bool = Query(True, description="Incluir caracteres especiales (!@#$...)")
):
    caracteres = string.ascii_letters
    if numeros:
        caracteres += string.digits
    if simbolos:
        caracteres += "!@#$%^&*()-_=+"

    password = "".join(secrets.choice(caracteres) for _ in range(longitud))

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
        sugerencias.append("Aumenta la longitud a al menos 12 caracteres.")

    if any(c.islower() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Agrega al menos una letra minúscula.")

    if any(c.isupper() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Agrega al menos una letra mayúscula.")

    if any(c.isdigit() for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Incluye al menos un número.")

    if any(c in "!@#$%^&*()-_=+[]{}|;:,.<>?/" for c in pwd):
        puntaje += 1
    else:
        sugerencias.append("Añade al menos un símbolo especial.")

    if puntaje >= 5:
        nivel = "Fuerte"
    elif puntaje >= 3:
        nivel = "Media"
    else:
        nivel = "Débil"

    return {
        "nivel": nivel,
        "puntaje": f"{puntaje}/6",
        "longitud": len(pwd),
        "sugerencias": sugerencias if sugerencias else ["¡Excelente! Tu contraseña cumple con todas las recomendaciones."]
    }
