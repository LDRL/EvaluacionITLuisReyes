from pydantic import BaseModel, EmailStr
from typing import List

# -----------------------------
# Base para crear un Cliente
# -----------------------------
class ClienteBase(BaseModel):
    nombre: str
    apellido: str
    email: EmailStr
    telefono: str

# -----------------------------
# Schema para crear un Cliente
# -----------------------------
class ClienteCrear(ClienteBase):
    pass

# -----------------------------
# Schema de respuesta de un Cliente
# -----------------------------
class ClienteRespuesta(BaseModel):
    id: int
    nombre: str
    apellido: str
    email: EmailStr
    telefono: str

    class Config:
        orm_mode = True

# -----------------------------
# Schema de respuesta con paginación
# -----------------------------
class ClienteResponseWithMeta(BaseModel):
    msg: str
    data: List[ClienteRespuesta]
    total: int
    limit: int
    currentPage: int
    totalPages: int
