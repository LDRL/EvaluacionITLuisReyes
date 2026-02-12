from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from config.db import get_db
from models.cliente import Cliente
from schemas.cliente import ClienteCrear, ClienteRespuesta, ClienteResponseWithMeta
from typing import List

router = APIRouter(prefix="/clientes", tags=["Clientes"])

# -------------------------------
# Crear Cliente
# -------------------------------
@router.post("/", response_model=ClienteRespuesta)
async def crear_cliente(cliente: ClienteCrear, db: AsyncSession = Depends(get_db)):
    # Verificar si el email ya existe
    result = await db.execute(select(Cliente).where(Cliente.email == cliente.email))
    existente = result.scalars().first()
    if existente:
        raise HTTPException(status_code=400, detail="El email ya está registrado")

    nuevo_cliente = Cliente(**cliente.dict())
    db.add(nuevo_cliente)
    await db.commit()
    await db.refresh(nuevo_cliente)
    return nuevo_cliente

# -------------------------------
# Listar Clientes con paginación
# -------------------------------
@router.get("/", response_model=ClienteResponseWithMeta)
async def listar_clientes(
    db: AsyncSession = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1),
):
    result = await db.execute(select(Cliente))
    clientes = result.scalars().all()

    total = len(clientes)
    totalPages = (total + limit - 1) // limit
    start = (page - 1) * limit
    end = start + limit

    ##data = clientes[start:end]

    data = [
        ClienteRespuesta(
            id=v.id,
            nombre=v.nombre,
            apellido=v.apellido,
            email=v.email,
            telefono=v.telefono,
            
        )
        for v in clientes[start:end]
    ]


    return ClienteResponseWithMeta(
        msg="Clientes obtenidos con éxito",
        data=data,
        total=total,
        limit=limit,
        currentPage=page,
        totalPages=totalPages
    )
