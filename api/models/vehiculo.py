from sqlalchemy import Column, ForeignKey, Integer, String, Float, Boolean
from sqlalchemy.orm import relationship
from config.db import Base

from models.region import Region
from models.tipo_carga import TipoCarga

class Vehiculo(Base):
    __tablename__ = "vehiculos"

    id = Column(Integer, primary_key=True, index=True)
    placa = Column(String(20), unique=True, nullable=False)
    capacidad_m3 = Column(Float, nullable=False)
    consumo_combustible_km = Column(Float, nullable=False)
    costo_depreciacion_km = Column(Float, nullable=False)
    disponible = Column(Boolean, default=True)

    tipo_carga_id = Column(Integer, ForeignKey("tipo_carga.id"))
    tipo_carga = relationship(TipoCarga)
    region_actual_id = Column(Integer, ForeignKey("regiones.id"))
    region_actual = relationship(Region)
    