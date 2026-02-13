from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import joinedload
from config.db import get_db
from models.conductor import Conductor
from models.tipo_carga import TipoCarga
from models.vehiculo import Vehiculo
from models.region import Region  # asegúrate de tener este modelo
from schemas.cotizacion import VerificarDisponibilidadSchema,VerificarDisponibilidadPilotoSchema
from services.servicio_disponibilidad import vehiculo_disponible
from services.servicio_piloto_disponible import piloto_disponible

router = APIRouter(prefix="/servicios", tags=["Servicios"])

@router.post("/verificar-disponibilidad")
async def verificar_disponibilidad(
    data: VerificarDisponibilidadSchema,
    db: AsyncSession = Depends(get_db)
):
    # 🔎 Traer vehículo junto con su región actual
    vehiculo_result = await db.execute(
        select(Vehiculo)
        .options(joinedload(Vehiculo.region_actual))  # carga la relación con Region
        .where(
            Vehiculo.placa == data.placa,
            Vehiculo.tipo_carga_id == data.id_tipo_carga
        )
    )
    vehiculo = vehiculo_result.scalar_one_or_none()

    if not vehiculo:
        return {
            "disponible": False,
            "mensaje": "Vehículo no encontrado o no compatible con el tipo de carga.",
            "region_actual": None
        }

    # Obtener info de la región actual
    region_info = {
        "id": vehiculo.region_actual.id if vehiculo.region_actual else None,
        "nombre": vehiculo.region_actual.nombre if vehiculo.region_actual else None
    }

    # 🔎 Validar si está disponible en la fecha
    disponible = await vehiculo_disponible(db, vehiculo.id, data.fecha_solicitada)
    if not disponible:
        return {
            "disponible": False,
            "mensaje": "Vehículo no disponible en la fecha solicitada.",
            "region_actual": region_info
        }

    # 🔎 Validar región de origen
    if vehiculo.region_actual_id != data.id_region_origen:
        return {
            "disponible": True,
            "mensaje": "Vehículo disponible, pero no está en la misma región de origen.",
            "region_actual": region_info
        }

    # Si todo está bien
    return {
        "disponible": True,
        "mensaje": "Vehículo disponible en la fecha, región y tipo de carga solicitados.",
        "region_actual": region_info
    }

@router.post("/verificar-piloto-disponible")
async def verificar_piloto_disponible(
    data: VerificarDisponibilidadPilotoSchema,
    db: AsyncSession = Depends(get_db)
):
    # 🔎 Traer piloto por código de empleado
    piloto_result = await db.execute(
        select(Conductor).where(
            Conductor.codigo_empleado == data.codigo_empleado,
            Conductor.tipo == "Piloto"
        )
    )
    piloto = piloto_result.scalar_one_or_none()

    if not piloto:
        return {
            "disponible": False,
            "mensaje": "Piloto no encontrado.",
            "piloto_info": None
        }

    # 🔎 Validar disponibilidad en la fecha
    disponible = await piloto_disponible(db, piloto.codigo_empleado, data.fecha_solicitada)

    if not disponible:
        return {
            "disponible": False,
            "mensaje": "Piloto no disponible en la fecha solicitada.",
            "piloto_info": {
                "nombre": piloto.nombre,
                "apellido": piloto.apellido,
                "codigo_empleado": piloto.codigo_empleado
            }
        }

    return {
        "disponible": True,
        "mensaje": "Piloto disponible en la fecha solicitada.",
        "piloto_info": {
            "nombre": piloto.nombre,
            "apellido": piloto.apellido,
            "codigo_empleado": piloto.codigo_empleado
        }
    }