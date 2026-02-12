from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from typing import List
from starlette.status import HTTP_204_NO_CONTENT
from passlib.context import CryptContext

from config.db import get_db
from models.user import users
from schemas.user import UserResponse, UserCreate, UserCount

user = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# =========================
# GET ALL USERS
# =========================
@user.get("/users", response_model=List[UserResponse])
def get_users(db: Session = Depends(get_db)):
    result = db.execute(users.select()).mappings().all()
    return result


# =========================
# COUNT USERS
# =========================
@user.get("/users/count", response_model=UserCount)
def get_users_count(db: Session = Depends(get_db)):
    result = db.execute(
        select(func.count()).select_from(users)
    ).scalar()

    return {"total": result}


# =========================
# GET ONE USER
# =========================
@user.get("/users/{id}", response_model=UserResponse)
def get_user(id: int, db: Session = Depends(get_db)):
    result = db.execute(
        users.select().where(users.c.id == id)
    ).mappings().first()

    if not result:
        raise HTTPException(status_code=404, detail="User not found")

    return result


# =========================
# CREATE USER
# =========================
@user.post("/users", response_model=UserResponse)
def create_user(user_data: UserCreate, db: Session = Depends(get_db)):
    hashed_password = pwd_context.hash(user_data.password)

    new_user = {
        "name": user_data.name,
        "email": user_data.email,
        "password": hashed_password,
    }

    result = db.execute(users.insert().values(new_user))
    db.commit()

    created_user = db.execute(
        users.select().where(users.c.id == result.lastrowid)
    ).mappings().first()

    return created_user


# =========================
# UPDATE USER
# =========================
@user.put("/users/{id}", response_model=UserResponse)
def update_user(id: int, user_data: UserCreate, db: Session = Depends(get_db)):

    hashed_password = pwd_context.hash(user_data.password)

    db.execute(
        users.update()
        .values(
            name=user_data.name,
            email=user_data.email,
            password=hashed_password,
        )
        .where(users.c.id == id)
    )

    db.commit()

    updated_user = db.execute(
        users.select().where(users.c.id == id)
    ).mappings().first()

    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")

    return updated_user


# =========================
# DELETE USER
# =========================
@user.delete("/users/{id}", status_code=HTTP_204_NO_CONTENT)
def delete_user(id: int, db: Session = Depends(get_db)):

    result = db.execute(
        users.delete().where(users.c.id == id)
    )

    db.commit()

    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="User not found")

    return
