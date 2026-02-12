from sqlalchemy import Column, Integer, String
from config.db import Base

class Region(Base):
    __tablename__ = "regiones"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50))