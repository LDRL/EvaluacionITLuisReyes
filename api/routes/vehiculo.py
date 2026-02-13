from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from config.db import get_db
from models.vehiculo import Vehiculo
from schemas.vehiculo import VehiculoCrear, VehiculoRespuesta, VehiculoResponseWithMeta
from typing import List

router = APIRouter(prefix="/vehiculos", tags=["Vehículos"])

# -------------------------------
# Crear Vehículo
# -------------------------------
@router.post("/", response_model=VehiculoRespuesta)
async def crear_vehiculo(vehiculo: VehiculoCrear, db: AsyncSession = Depends(get_db)):
    # Verificar si la placa ya existe
    result = await db.execute(select(Vehiculo).where(Vehiculo.placa == vehiculo.placa))
    existente = result.scalars().first()
    if existente:
        raise HTTPException(status_code=400, detail="La placa ya existe")
    
    nuevo_vehiculo = Vehiculo(**vehiculo.dict())
    db.add(nuevo_vehiculo)
    await db.commit()
    await db.refresh(nuevo_vehiculo)

    # Recargar relaciones para tener tipo_carga.nombre y region_actual.nombre
    await db.refresh(nuevo_vehiculo, attribute_names=["tipo_carga", "region_actual"])

    return VehiculoRespuesta(
        id=nuevo_vehiculo.id,
        placa=nuevo_vehiculo.placa,
        capacidad_m3=nuevo_vehiculo.capacidad_m3,
        consumo_combustible_km=nuevo_vehiculo.consumo_combustible_km,
        costo_depreciacion_km=nuevo_vehiculo.costo_depreciacion_km,
        disponible=nuevo_vehiculo.disponible,
        tipo_carga=nuevo_vehiculo.tipo_carga.nombre,
        region_actual=nuevo_vehiculo.region_actual.nombre
    )

# -------------------------------
# Listar Vehículos con paginación
# -------------------------------
@router.get("/", response_model=VehiculoResponseWithMeta)
async def listar_vehiculos(
    db: AsyncSession = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1),
):
    # Query con relaciones cargadas
    result = await db.execute(
        select(Vehiculo)
        .options(
            selectinload(Vehiculo.tipo_carga),
            selectinload(Vehiculo.region_actual)
        )
    )
    vehiculos = result.scalars().all()

    total = len(vehiculos)
    totalPages = (total + limit - 1) // limit
    start = (page - 1) * limit
    end = start + limit

    # Convertir a schema de respuesta
    data = [
        VehiculoRespuesta(
            id=v.id,
            placa=v.placa,
            capacidad_m3=v.capacidad_m3,
            consumo_combustible_km=v.consumo_combustible_km,
            costo_depreciacion_km=v.costo_depreciacion_km,
            disponible=v.disponible,
            tipo_carga=v.tipo_carga.nombre,
            region_actual=v.region_actual.nombre
        )
        for v in vehiculos[start:end]
    ]

    return VehiculoResponseWithMeta(
        msg="Vehículos obtenidos con éxito",
        data=data,
        total=total,
        limit=limit,
        currentPage=page,
        totalPages=totalPages
    )

@router.get("/placa/{placa}", response_model=VehiculoRespuesta)
async def obtener_vehiculo_por_placa(
    placa: str,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Vehiculo)
        .options(
            selectinload(Vehiculo.tipo_carga),
            selectinload(Vehiculo.region_actual)
        )
        .where(Vehiculo.placa == placa)
    )

    vehiculo = result.scalars().first()

    if not vehiculo:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")

    return VehiculoRespuesta(
        id=vehiculo.id,
        placa=vehiculo.placa,
        capacidad_m3=vehiculo.capacidad_m3,
        consumo_combustible_km=vehiculo.consumo_combustible_km,
        costo_depreciacion_km=vehiculo.costo_depreciacion_km,
        disponible=vehiculo.disponible,
        tipo_carga=vehiculo.tipo_carga.nombre,
        region_actual=vehiculo.region_actual.nombre
    )