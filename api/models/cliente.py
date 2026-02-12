from sqlalchemy import Column, Integer, String, Float, Boolean
from config.db import Base

class Cliente(Base):
    __tablename__ = "clientes"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50))
    apellido = Column(String(50))
    email = Column(String(100))
    telefono = Column(String(13))
