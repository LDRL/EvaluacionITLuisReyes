from pydantic import BaseModel
from typing import List, Optional

# -------------------------------
# Campos base de Conductor
# -------------------------------
class ConductorBase(BaseModel):
    nombre: str
    apellido: str
    telefono: str
    estado: str   # "Disponible", "En servicio"
    tipo: str     # "Conductor" o "Ayudante"
    codigo_empleado: str

# -------------------------------
# Schema para crear conductor
# -------------------------------
class ConductorCrear(ConductorBase):
    pass

# -------------------------------
# Schema para respuesta de un conductor
# -------------------------------
class ConductorRespuesta(ConductorBase):
    id: int

    class Config:
        orm_mode = True  # Esto permite que Pydantic lea atributos de SQLAlchemy

# -------------------------------
# Schema para lista de conductores con metadatos
# -------------------------------
class ConductorResponseWithMeta(BaseModel):
    msg: str
    data: List[ConductorRespuesta]
    total: int
    limit: int
    currentPage: int
    totalPages: int
