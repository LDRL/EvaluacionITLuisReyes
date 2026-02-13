from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.vehiculo import router as vehiculo_router
from routes.servicio import router as servicio_router
from routes.cliente import router as cliente_router
from routes.conductor import router as conductor_router
from routes.catalogo import router as catalogo_router


from config.openapi import tags_metadata

app = FastAPI(
    title="API",
    description="a REST API using python and mysql",
    version="0.0.1",
    openapi_tags=tags_metadata,
)

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       #solo para pruebas locales
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluimos el router de Vehiculos
app.include_router(vehiculo_router, prefix="/api")
app.include_router(servicio_router, prefix="/api")
app.include_router(cliente_router, prefix="/api")
app.include_router(conductor_router, prefix="/api")
app.include_router(catalogo_router, prefix="/api")
