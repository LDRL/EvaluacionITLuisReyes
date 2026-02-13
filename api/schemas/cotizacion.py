from pydantic import BaseModel, Field
from datetime import date

class VerificarDisponibilidadSchema(BaseModel):
    placa: str
    id_region_origen: int = Field(..., gt=0)
    id_region_destino: int = Field(..., gt=0)
    id_tipo_carga: int = Field(..., gt=0)
    fecha_solicitada: date
    distancia: float = Field(..., gt=0)

    # Configuración para Pydantic V2
    model_config = {
        "from_attributes": True,  # reemplaza orm_mode
        "json_schema_extra": {
            "example": {
                "placa": "MB1043",
                "id_region_origen": 2,
                "id_region_destino": 3,
                "id_tipo_carga": 1,
                "fecha_solicitada": "2026-02-20",
                "distancia": 150
            }
        }
    }

class VerificarDisponibilidadPilotoSchema(BaseModel):
    codigo_empleado: str
    fecha_solicitada: date