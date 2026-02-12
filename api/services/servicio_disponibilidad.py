

from models.servicio import Servicio


def vehiculo_disponible(db, id_vehiculo, fecha):
    servicio = db.query(Servicio).filter(
        Servicio.id_vehiculo == id_vehiculo,
        Servicio.fecha_asignada == fecha,
        Servicio.estado == 'disponible'
    ).first()

    return servicio is None