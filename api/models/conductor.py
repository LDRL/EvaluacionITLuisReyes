from sqlalchemy import Column, Integer, String
from config.db import Base

##conductor o ayudante
class Conductor(Base):
    __tablename__ = "conductores"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50))
    apellido = Column(String(50))
    telefono = Column(String(13))
    estado = Column(String(15)) ## Disponible, En servicio
    tipo = Column(String(15)) ## Conductor o ayudante
    codigo_empleado = Column(String(20))