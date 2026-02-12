from sqlalchemy import Column, Integer, String, Float, Boolean
from config.db import Base

class TipoCarga(Base):
    __tablename__ = "tipo_carga"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50))