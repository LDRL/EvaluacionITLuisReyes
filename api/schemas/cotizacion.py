from pydantic import BaseModel, Field
from datetime import date

class CotizacionSchema(BaseModel):
    capacidad_requerida: float = Field(..., gt=0)
    tipo_carga_id: int = Field(..., gt=0)   # 👈 ahora es ID
    fecha: date
    distancia: float = Field(..., gt=0)
    viaticos: float = Field(default=0, ge=0)
    peajes: float = Field(default=0, ge=0)
    porcentaje_cliente: float = Field(..., ge=0, le=100)

    model_config = {
        "from_attributes": True,
        "json_schema_extra": {
            "example": {
                "capacidad_requerida": 20,
                "tipo_carga_id": 1,
                "fecha": "2026-02-20",
                "distancia": 150,
                "viaticos": 5000,
                "peajes": 2000,
                "porcentaje_cliente": 15
            }
        }
    }
