from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from config.db import get_db
from models.region import Region
from models.tipo_carga import TipoCarga
from schemas.catalogo import CatalogoBase
from typing import List

router = APIRouter(prefix="/catalogos", tags=["Catalogos"])


# --------------------------------
# Obtener catálogo de regiones
# --------------------------------
@router.get("/regiones", response_model=List[CatalogoBase])
async def obtener_regiones(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Region).order_by(Region.nombre))
    regiones = result.scalars().all()
    return regiones


# --------------------------------
# Obtener catálogo de tipos de carga
# --------------------------------
@router.get("/tipos_carga", response_model=List[CatalogoBase])
async def obtener_tipos_carga(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(TipoCarga).order_by(TipoCarga.nombre))
    tipos = result.scalars().all()
    return tipos
