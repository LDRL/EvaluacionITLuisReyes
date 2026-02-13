from sqlalchemy import Column, ForeignKey, Integer
from sqlalchemy.orm import relationship
from config.db import Base
from models.conductor import Conductor
from models.servicio import Servicio


##Contiene conductor y ayudante
class ServicioConductor(Base):
    __tablename__ = "servicio_conductor"

    id = Column(Integer, primary_key=True, index=True)
    id_servicio = Column(Integer, ForeignKey("servicios.id"))
    servicio = relationship(Servicio)

    id_colaborador = Column(Integer, ForeignKey("conductores.id"))
    colaborador = relationship(Conductor)

    horas_asignada = Column(Integer)
    viaticos = Column(Integer)
