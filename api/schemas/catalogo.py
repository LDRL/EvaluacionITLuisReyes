## Ayuda para region, tipo carga
from pydantic import BaseModel

class CatalogoBase(BaseModel):
    id: int
    nombre: str

    model_config = {
        "from_attributes": True
    }