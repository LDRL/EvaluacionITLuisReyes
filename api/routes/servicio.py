from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from config.db import get_db
from models.tipo_carga import TipoCarga
from models.vehiculo import Vehiculo
from schemas.cotizacion import CotizacionSchema
from typing import List

from services.servicio_calculo_costo import calcular_costo
from services.servicio_disponibilidad import vehiculo_disponible

router = APIRouter(prefix="/servicios", tags=["Servicios"])

@router.post("/cotizar")
async def cotizar_servicio(
    data: CotizacionSchema,
    db: AsyncSession = Depends(get_db)
):

    # 🔎 Validar que el tipo de carga exista
    tipo_result = await db.execute(
        select(TipoCarga).where(TipoCarga.id == data.tipo_carga_id)
    )
    tipo = tipo_result.scalar_one_or_none()

    if not tipo:
        raise HTTPException(status_code=404, detail="Tipo de carga no válido")

    # 🔎 Buscar vehículos compatibles
    result = await db.execute(
        select(Vehiculo).where(
            Vehiculo.capacidad_m3 >= data.capacidad_requerida,
            Vehiculo.tipo_carga_id == data.tipo_carga_id,
            Vehiculo.disponible == True
        )
    )

    vehiculos = result.scalars().all()

    mejor_opcion = None
    menor_costo = float("inf")

    for vehiculo in vehiculos:
        disponible = await vehiculo_disponible(db, vehiculo.id, data.fecha)

        if disponible:
            costo = calcular_costo(
                vehiculo,
                data.distancia,
                data.viaticos,
                data.peajes,
                data.porcentaje_cliente
            )

            if costo < menor_costo:
                menor_costo = costo
                mejor_opcion = vehiculo

    if not mejor_opcion:
        return {
            "mensaje": "No disponible en fecha solicitada. Proponer fecha alternativa."
        }

    return {
        "vehiculo": mejor_opcion.placa,
        "tipo_carga": tipo.nombre,
        "costo_estimado": menor_costo
    }