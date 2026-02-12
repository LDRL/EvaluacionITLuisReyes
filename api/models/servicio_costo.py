from sqlalchemy import Column, ForeignKey, Integer, String, Float, Boolean
from sqlalchemy.orm import relationship
from config.db import Base

class ServicioCosto(Base):
    __tablename__ = "servicio_costo"

    id = Column(Integer, primary_key=True, index=True)
    ##id_servicio
    id_servicio = Column(Integer, ForeignKey("servicio.id"))
    servicio = relationship("Servicio")
    combustible = Column(Float)
    depreaciacion = Column(Float)
    viaticos = Column(Float)
    peajes = Column(Float)
    gastos_adicionales = Column(Float)
    total_operativo = Column(Float)
    recargo_cliente = Column(Float)
    total_final = Column(Float)