import asyncio
from config.db import engine, Base
from models.vehiculo import Vehiculo  # importa todos tus modelos aquí

async def init_db():
    async with engine.begin() as conn:
        # Esto crea todas las tablas definidas con Base
        await conn.run_sync(Base.metadata.create_all)

if __name__ == "__main__":
    asyncio.run(init_db())