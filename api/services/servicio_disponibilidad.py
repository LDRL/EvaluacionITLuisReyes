from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from models.servicio import Servicio

async def vehiculo_disponible(db: AsyncSession, id_vehiculo: int, fecha_solicitada):
    """Retorna True si el vehículo está disponible en la fecha solicitada."""
    result = await db.execute(
        select(Servicio).where(
            Servicio.id_vehiculo == id_vehiculo,
            Servicio.fecha_asignada == fecha_solicitada,
            Servicio.estado.in_(["cotizacion", "enCurso"])
        )
    )
    servicio_ocupado = result.scalars().first()
    return servicio_ocupado is None