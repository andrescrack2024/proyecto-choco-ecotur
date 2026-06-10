from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import get_current_user
from models.message import MessageCreate, MessageUpdate, MessageResponse, TypingStatusRequest
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any

router = APIRouter()

def update_user_activity(db, current_user: Dict[str, Any]):
    current_user_id = current_user.get("user_id") or current_user.get("id") or current_user.get("_id")
    if current_user_id:
        try:
            db.users.update_one({"_id": ObjectId(current_user_id)}, {"$set": {"last_active": datetime.utcnow()}})
        except Exception as e:
            print(f"Error updating user activity: {e}")

@router.post("/", response_model=MessageResponse)
async def send_message(message: MessageCreate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Enviar mensaje directo (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    # Verificar que sender y receiver existan
    sender = db.users.find_one({"_id": ObjectId(message.sender_id)})
    receiver = db.users.find_one({"_id": ObjectId(message.receiver_id)})
    
    if not sender or not receiver:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    message_dict = message.dict()
    message_dict["read"] = False
    message_dict["created_at"] = datetime.utcnow()
    message_dict["updated_at"] = datetime.utcnow()
    
    result = db.messages.insert_one(message_dict)
    
    created_message = db.messages.find_one({"_id": result.inserted_id})
    created_message["id"] = str(created_message.pop("_id"))
    return created_message

@router.get("/conversation/{user_id}/{other_user_id}", response_model=List[MessageResponse])
async def get_conversation(user_id: str, other_user_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener conversación entre dos usuarios (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    messages = list(db.messages.find({
        "$or": [
            {"sender_id": user_id, "receiver_id": other_user_id},
            {"sender_id": other_user_id, "receiver_id": user_id}
        ]
    }).sort("created_at", 1))
    
    result = []
    for msg in messages:
        msg["id"] = str(msg.pop("_id"))
        result.append(msg)
    
    return result

@router.get("/inbox/{user_id}", response_model=List[MessageResponse])
async def get_inbox(user_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener bandeja de entrada de un usuario (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    messages = list(db.messages.find({"receiver_id": user_id}).sort("created_at", -1))
    
    result = []
    for msg in messages:
        msg["id"] = str(msg.pop("_id"))
        result.append(msg)
    
    return result

@router.get("/sent/{user_id}", response_model=List[MessageResponse])
async def get_sent_messages(user_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener mensajes enviados por un usuario (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    messages = list(db.messages.find({"sender_id": user_id}).sort("created_at", -1))
    
    result = []
    for msg in messages:
        msg["id"] = str(msg.pop("_id"))
        result.append(msg)
    
    return result

@router.get("/{message_id}", response_model=MessageResponse)
async def get_message(message_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener detalles de un mensaje (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    try:
        message = db.messages.find_one({"_id": ObjectId(message_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
    
    message["id"] = str(message.pop("_id"))
    return message

@router.put("/{message_id}", response_model=MessageResponse)
async def update_message(message_id: str, message_update: MessageUpdate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar mensaje (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    try:
        message = db.messages.find_one({"_id": ObjectId(message_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
    
    # Validar que sea el mismo emisor
    current_user_id = str(current_user.get("_id") or current_user.get("id") or current_user.get("user_id"))
    if message["sender_id"] != current_user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No tienes permisos para modificar este mensaje")
    
    # Validar límite de 2 minutos (120 segundos)
    time_elapsed = (datetime.utcnow() - message["created_at"]).total_seconds()
    if time_elapsed > 120:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El tiempo límite de 2 minutos para editar este mensaje ha expirado")
        
    update_data = message_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    db.messages.update_one({"_id": ObjectId(message_id)}, {"$set": update_data})
    
    updated_message = db.messages.find_one({"_id": ObjectId(message_id)})
    updated_message["id"] = str(updated_message.pop("_id"))
    return updated_message

@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_message(message_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Eliminar un mensaje (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    try:
        message = db.messages.find_one({"_id": ObjectId(message_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
        
    # Validar que sea el mismo emisor
    current_user_id = str(current_user.get("_id") or current_user.get("id") or current_user.get("user_id"))
    if message["sender_id"] != current_user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No tienes permisos para eliminar este mensaje")
        
    # Validar límite de 2 minutos (120 segundos)
    time_elapsed = (datetime.utcnow() - message["created_at"]).total_seconds()
    if time_elapsed > 120:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El tiempo límite de 2 minutos para eliminar este mensaje ha expirado")
        
    db.messages.delete_one({"_id": ObjectId(message_id)})
    return None

@router.put("/{message_id}/mark-as-read", response_model=MessageResponse)
async def mark_as_read(message_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Marcar mensaje como leído (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
    
    try:
        result = db.messages.update_one(
            {"_id": ObjectId(message_id)},
            {"$set": {"read": True, "updated_at": datetime.utcnow()}}
        )
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mensaje no encontrado")
    
    updated_message = db.messages.find_one({"_id": ObjectId(message_id)})
    updated_message["id"] = str(updated_message.pop("_id"))
    return updated_message

@router.post("/typing", status_code=status.HTTP_200_OK)
async def set_typing_status(typing_req: TypingStatusRequest, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Establecer si un usuario está escribiendo a otro (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
        
    # Upsert el estado de escritura
    db.typing_status.update_one(
        {"sender_id": typing_req.sender_id, "receiver_id": typing_req.receiver_id},
        {
            "$set": {
                "is_typing": typing_req.is_typing,
                "updated_at": datetime.utcnow()
            }
        },
        upsert=True
    )
    return {"message": "Estado de escritura actualizado"}

@router.get("/typing/{sender_id}/{receiver_id}")
async def get_typing_status(sender_id: str, receiver_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener si un usuario específico está escribiendo a otro (requiere autenticación)"""
    db = database.get_db()
    update_user_activity(db, current_user)
        
    # Verificar estado de escritura
    status_doc = db.typing_status.find_one({"sender_id": sender_id, "receiver_id": receiver_id})
    is_typing_val = False
    if status_doc:
        time_elapsed = (datetime.utcnow() - status_doc["updated_at"]).total_seconds()
        if time_elapsed <= 4.0:
            is_typing_val = status_doc.get("is_typing", False)
            
    # Obtener el estado online del sender_id
    is_online = False
    last_active_str = None
    try:
        sender_user = db.users.find_one({"_id": ObjectId(sender_id)})
        if sender_user and "last_active" in sender_user:
            last_active = sender_user["last_active"]
            # Si su última actividad fue hace menos de 10 segundos, se considera Online
            is_online = (datetime.utcnow() - last_active).total_seconds() < 10.0
            last_active_str = last_active.isoformat() + "Z"
    except Exception as e:
        print(f"Error checking online status for user {sender_id}: {e}")
        
    return {
        "is_typing": is_typing_val,
        "is_online": is_online,
        "last_active": last_active_str
    }
