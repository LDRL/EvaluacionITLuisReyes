from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from config.db import get_db
from models.conductor import Conductor
from schemas.conductor import ConductorCrear, ConductorRespuesta, ConductorResponseWithMeta

router = APIRouter(prefix="/conductores", tags=["Conductores"])

# -------------------------------
# Listar Conductores con paginación
# -------------------------------
@router.get("/", response_model=ConductorResponseWithMeta)
async def listar_conductores(
    db: AsyncSession = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1),
):
    result = await db.execute(select(Conductor))
    conductores = result.scalars().all()

    total = len(conductores)
    totalPages = (total + limit - 1) // limit
    start = (page - 1) * limit
    end = start + limit

    data = [
        ConductorRespuesta(
            id=c.id,
            nombre=c.nombre,
            apellido=c.apellido,
            telefono=c.telefono,
            estado=c.estado,
            tipo=c.tipo,
            codigo_empleado = c.codigo_empleado
        )
        for c in conductores[start:end]
    ]

    return ConductorResponseWithMeta(
        msg="Conductores obtenidos con éxito",
        data=data,
        total=total,
        limit=limit,
        currentPage=page,
        totalPages=totalPages
    )

# -------------------------------
# Listar solo Pilotos
# -------------------------------
@router.get("/pilotos", response_model=ConductorResponseWithMeta)
async def listar_solo_conductores(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Conductor).where(Conductor.tipo == "Piloto"))
    conductores = result.scalars().all()

    data = [
        ConductorRespuesta(
            id=c.id,
            nombre=c.nombre,
            apellido=c.apellido,
            telefono=c.telefono,
            estado=c.estado,
            tipo=c.tipo,
            codigo_empleado = c.codigo_empleado
        )
        for c in conductores
    ]

    return ConductorResponseWithMeta(
        msg="Conductores obtenidos con éxito",
        data=data,
        total=len(data),
        limit=len(data),
        currentPage=1,
        totalPages=1
    )


# -------------------------------
# Listar solo Ayudantes
# -------------------------------
@router.get("/ayudantes", response_model=ConductorResponseWithMeta)
async def listar_solo_ayudantes(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Conductor).where(Conductor.tipo == "Ayudante"))
    ayudantes = result.scalars().all()

    data = [
        ConductorRespuesta(
            id=a.id,
            nombre=a.nombre,
            apellido=a.apellido,
            telefono=a.telefono,
            estado=a.estado,
            tipo=a.tipo,
            codigo_empleado = c.codigo_empleado
        )
        for a in ayudantes
    ]

    return ConductorResponseWithMeta(
        msg="Ayudantes obtenidos con éxito",
        data=data,
        total=len(data),
        limit=len(data),
        currentPage=1,
        totalPages=1
    )
