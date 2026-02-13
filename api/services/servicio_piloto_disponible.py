from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import joinedload
from models.servicio import Servicio
from models.servicio_conductor import ServicioConductor
from models.conductor import Conductor

async def piloto_disponible(db: AsyncSession, codigo_empleado: str, fecha_solicitada):
    """
    Retorna True si el piloto está disponible en la fecha solicitada.
    Un piloto no está disponible si tiene algún Servicio en estado 'cotizacion' o 'enCurso'.
    """

    # Subconsulta para servicios del piloto en la fecha
    result = await db.execute(
        select(Servicio)
        .join(ServicioConductor, ServicioConductor.id_servicio == Servicio.id)
        .join(Conductor, Conductor.id == ServicioConductor.id_colaborador)
        .where(
            Conductor.codigo_empleado == codigo_empleado,
            Servicio.fecha_asignada == fecha_solicitada,
            Servicio.estado.in_(["cotizacion", "enCurso"])
        )
    )
    
    servicio_ocupado = result.scalars().first()
    return servicio_ocupado is None
