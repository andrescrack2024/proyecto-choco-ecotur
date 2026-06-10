from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import get_current_user
from models.service import ServiceCreate, ServiceUpdate
from models.user import UserRole
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any

router = APIRouter()


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_service(service: ServiceCreate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Crear un servicio/oferta por parte de un operador (requiere autenticación)"""
    db = database.get_db()

    # Verificar que el operador existe y está activo
    try:
        operator = db.users.find_one({"_id": ObjectId(service.operator_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Operator ID inválido")

    if not operator:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Operador no encontrado")
    if operator.get("role") != UserRole.OPERATOR:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El usuario no es operador")
    if operator.get("status") != "active":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Operador no activo")

    svc = service.dict()
    svc["created_at"] = datetime.utcnow()
    svc["updated_at"] = datetime.utcnow()

    result = db.services.insert_one(svc)
    created = db.services.find_one({"_id": result.inserted_id})
    created["id"] = str(created.pop("_id"))
    return created


@router.get("/", response_model=List[dict])
async def list_services(operator_id: str = None):
    """Listar servicios (público)"""
    db = database.get_db()
    query = {}
    if operator_id:
        query["operator_id"] = operator_id

    services = db.services.find(query)
    result = []
    for s in services:
        try:
            op_id = s.get("operator_id")
            if not op_id:
                continue
            operator = db.users.find_one({"_id": ObjectId(op_id)})
            if not operator or operator.get("role") != UserRole.OPERATOR or operator.get("status") != "active":
                continue
            s["id"] = str(s.pop("_id"))
            result.append(s)
        except Exception:
            continue
    return result


@router.get("/{service_id}")
async def get_service(service_id: str):
    db = database.get_db()
    try:
        s = db.services.find_one({"_id": ObjectId(service_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    if not s:
        raise HTTPException(status_code=status.HTTP_444_NOT_FOUND if hasattr(status, "HTTP_444_NOT_FOUND") else status.HTTP_404_NOT_FOUND, detail="Servicio no encontrado")
    
    # Verificar que el operador pertenece a la base de datos y está activo
    op_id = s.get("operator_id")
    if not op_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Servicio sin operador asignado")
    try:
        operator = db.users.find_one({"_id": ObjectId(op_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID de operador inválido")
    if not operator or operator.get("role") != UserRole.OPERATOR or operator.get("status") != "active":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El operador de este servicio no existe o no está activo")

    s["id"] = str(s.pop("_id"))
    return s


@router.put("/{service_id}")
async def update_service(service_id: str, service_update: ServiceUpdate, operator_id: str = None, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar servicio (requiere autenticación)"""
    db = database.get_db()
    try:
        existing = db.services.find_one({"_id": ObjectId(service_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    if not existing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Servicio no encontrado")

    owner_id = existing.get("operator_id")
    if operator_id is None:
        # allow operator_id in body as fallback
        operator_id = service_update.operator_id

    if not operator_id or operator_id != owner_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Solo el operador propietario puede actualizar este servicio")

    update_data = service_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()

    db.services.update_one({"_id": ObjectId(service_id)}, {"$set": update_data})

    updated = db.services.find_one({"_id": ObjectId(service_id)})
    updated["id"] = str(updated.pop("_id"))
    return updated


@router.delete("/{service_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_service(service_id: str, operator_id: str = None, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Eliminar servicio (requiere autenticación)"""
    db = database.get_db()
    try:
        existing = db.services.find_one({"_id": ObjectId(service_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    if not existing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Servicio no encontrado")

    owner_id = existing.get("operator_id")
    if not operator_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="operator_id es requerido para eliminar")
    if operator_id != owner_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Solo el operador propietario puede eliminar este servicio")

    db.services.delete_one({"_id": ObjectId(service_id)})
    return None
