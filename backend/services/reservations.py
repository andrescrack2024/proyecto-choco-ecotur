from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import get_current_user
from models.reservation import ReservationCreate, ReservationUpdate, ReservationResponse, ReservationStatus
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any

router = APIRouter()

@router.post("/", response_model=ReservationResponse)
async def create_reservation(reservation: ReservationCreate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Crear nueva reserva (requiere autenticación)"""
    db = database.get_db()
    
    # Verificar que tourist y operator existan
    tourist = db.users.find_one({"_id": ObjectId(reservation.tourist_id)})
    operator = db.users.find_one({"_id": ObjectId(reservation.operator_id)})
    
    if not tourist or not operator:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
        
    if tourist.get("role") == "operator":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Los operadores no pueden realizar reservas")
    
    reservation_dict = reservation.dict()
    reservation_dict["status"] = ReservationStatus.PENDING
    reservation_dict["created_at"] = datetime.utcnow()
    reservation_dict["updated_at"] = datetime.utcnow()
    
    result = db.reservations.insert_one(reservation_dict)
    
    created_reservation = db.reservations.find_one({"_id": result.inserted_id})
    created_reservation["id"] = str(created_reservation.pop("_id"))
    return created_reservation

@router.get("/", response_model=List[ReservationResponse])
async def list_reservations(tourist_id: str = None, operator_id: str = None, status: str = None, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Listar reservas (requiere autenticación)"""
    db = database.get_db()
    
    query = {}
    if tourist_id:
        query["tourist_id"] = tourist_id
    if operator_id:
        query["operator_id"] = operator_id
    if status:
        query["status"] = status
    
    reservations = db.reservations.find(query).sort("created_at", -1)
    result = []
    for res in reservations:
        res["id"] = str(res.pop("_id"))
        result.append(res)
    return result

@router.get("/{reservation_id}", response_model=ReservationResponse)
async def get_reservation(reservation_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener detalles de una reserva (requiere autenticación)"""
    db = database.get_db()
    
    try:
        reservation = db.reservations.find_one({"_id": ObjectId(reservation_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not reservation:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reserva no encontrada")
    
    reservation["id"] = str(reservation.pop("_id"))
    return reservation

@router.put("/{reservation_id}", response_model=ReservationResponse)
async def update_reservation(reservation_id: str, reservation_update: ReservationUpdate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar estado o detalles de una reserva (requiere autenticación)"""
    db = database.get_db()
    
    try:
        reservation = db.reservations.find_one({"_id": ObjectId(reservation_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not reservation:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reserva no encontrada")
    
    update_data = reservation_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    db.reservations.update_one({"_id": ObjectId(reservation_id)}, {"$set": update_data})
    
    updated_reservation = db.reservations.find_one({"_id": ObjectId(reservation_id)})
    updated_reservation["id"] = str(updated_reservation.pop("_id"))
    return updated_reservation

@router.delete("/{reservation_id}", status_code=status.HTTP_204_NO_CONTENT)
async def cancel_reservation(reservation_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Cancelar una reserva (requiere autenticación)"""
    db = database.get_db()
    
    try:
        reservation = db.reservations.find_one({"_id": ObjectId(reservation_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not reservation:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reserva no encontrada")
    
    db.reservations.update_one({"_id": ObjectId(reservation_id)}, {"$set": {"status": ReservationStatus.CANCELLED, "updated_at": datetime.utcnow()}})
    
    return None
