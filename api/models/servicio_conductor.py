from sqlalchemy import Column, ForeignKey, Integer
from sqlalchemy.orm import relationship

from config.db import Base


##Contiene conductor y ayudante
class ServicioConductor(Base):
    __tablename__ = "vehiculos"

    id = Column(Integer, primary_key=True, index=True)
    id_servicio = Column(Integer, ForeignKey("servicio.id"))
    servicio = relationship("Servicio")

    id_colaborador = Column(Integer, ForeignKey("conductor.id"))
    colaborador = relationship("Conductor")

    horas_asignada = Column(Integer)
    viaticos = Column(Integer)
    viaticos = Column