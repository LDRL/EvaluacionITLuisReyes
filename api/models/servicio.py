from sqlalchemy import Column, Date, ForeignKey, Integer, String, Float, Boolean
from config.db import Base

class Servicio(Base):
    __tablename__ = "servicios"

    id = Column(Integer, primary_key=True, index=True)
    id_cliente = Column(Integer, ForeignKey('clientes.id'))
    id_vehiculo = Column(Integer, ForeignKey('vehiculos.id'))
    id_tipo_carga = Column(Integer, ForeignKey('tipo_carga.id'))
    fecha_solicitada = Column(Date)
    fecha_asignada = Column(Date)
    id_region_origen = Column(Integer, ForeignKey('regiones.id'))
    id_region_destino = Column(Integer, ForeignKey('regiones.id'))
    distancia = Column(Float)
    costo_total = Column(Float)
    estado = Column(String)

##id_servicio
##id_cliente
##id_vehiculo
##id_tipo_carga
##fecha_solicitada
##fecha_asignada
##id_region_origen
##id_region_destino
##distancia_km
##costo_total
##estado ("Cotizado, confirmado, en_curso, Finalizado, Cancelado")