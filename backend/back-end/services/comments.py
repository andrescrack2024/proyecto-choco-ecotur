from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import get_current_user
from models.comment import CommentCreate, CommentUpdate, CommentResponse
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any

router = APIRouter()

@router.post("/", response_model=CommentResponse)
async def create_comment(comment: CommentCreate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Crear nuevo comentario (requiere autenticación)"""
    db = database.get_db()
    
    # Verificar que tourist y operator existan
    tourist = db.users.find_one({"_id": ObjectId(comment.tourist_id)})
    operator = db.users.find_one({"_id": ObjectId(comment.operator_id)})
    
    if not tourist or not operator:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
        
    if tourist.get("role") == "operator" and str(comment.tourist_id) != str(comment.operator_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Los operadores solo pueden comentar en sus propias publicaciones")
    
    comment_dict = comment.dict()
    comment_dict["created_at"] = datetime.utcnow()
    comment_dict["updated_at"] = datetime.utcnow()
    
    result = db.comments.insert_one(comment_dict)
    
    created_comment = db.comments.find_one({"_id": result.inserted_id})
    created_comment["id"] = str(created_comment.pop("_id"))
    return created_comment

@router.get("/", response_model=List[CommentResponse])
async def list_comments(operator_id: str = None, service_name: str = None, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Listar comentarios (requiere autenticación)"""
    db = database.get_db()
    
    query = {}
    if operator_id:
        query["operator_id"] = operator_id
    if service_name:
        query["service_name"] = service_name
    
    comments = db.comments.find(query).sort("created_at", -1)
    result = []
    for comment in comments:
        comment["id"] = str(comment.pop("_id"))
        result.append(comment)
    return result

@router.get("/{comment_id}", response_model=CommentResponse)
async def get_comment(comment_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener detalles de un comentario (requiere autenticación)"""
    db = database.get_db()
    
    try:
        comment = db.comments.find_one({"_id": ObjectId(comment_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not comment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Comentario no encontrado")
    
    comment["id"] = str(comment.pop("_id"))
    return comment

@router.put("/{comment_id}", response_model=CommentResponse)
async def update_comment(comment_id: str, comment_update: CommentUpdate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar un comentario (solo quien lo creó, requiere autenticación)"""
    db = database.get_db()
    
    try:
        comment = db.comments.find_one({"_id": ObjectId(comment_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not comment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Comentario no encontrado")
        
    if current_user.get("role") == "operator" and str(comment.get("operator_id")) != str(current_user.get("_id")):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Los operadores solo pueden responder comentarios de sus propias publicaciones")
    
    update_data = comment_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    db.comments.update_one({"_id": ObjectId(comment_id)}, {"$set": update_data})
    
    updated_comment = db.comments.find_one({"_id": ObjectId(comment_id)})
    updated_comment["id"] = str(updated_comment.pop("_id"))
    return updated_comment

@router.delete("/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_comment(comment_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Eliminar un comentario (requiere autenticación)"""
    db = database.get_db()
    
    try:
        result = db.comments.delete_one({"_id": ObjectId(comment_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Comentario no encontrado")
    
    return None
