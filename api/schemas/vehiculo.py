from pydantic import BaseModel
from typing import List

# -----------------------------
# Base para crear un Vehiculo
# -----------------------------
class VehiculoBase(BaseModel):
    placa: str
    capacidad_m3: float
    consumo_combustible_km: float
    costo_depreciacion_km: float
    tipo_carga_id: int      # ID del tipo de carga
    region_actual_id: int   # ID de la región
    disponible: bool = True

# -----------------------------
# Schema para crear un Vehiculo
# -----------------------------
class VehiculoCrear(VehiculoBase):
    pass

# -----------------------------
# Schema de respuesta de un Vehiculo
# -----------------------------
class VehiculoRespuesta(BaseModel):
    id: int
    placa: str
    capacidad_m3: float
    consumo_combustible_km: float
    costo_depreciacion_km: float
    disponible: bool
    tipo_carga: str         # Nombre del tipo de carga
    region_actual: str      # Nombre de la región

    class Config:
        from_attributes = True

# -----------------------------
# Schema de respuesta con paginación
# -----------------------------
class VehiculoResponseWithMeta(BaseModel):
    msg: str
    data: List[VehiculoRespuesta]
    total: int
    limit: int
    currentPage: int
    totalPages: int
