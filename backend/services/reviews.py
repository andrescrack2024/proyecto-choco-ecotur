from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import get_current_user
from models.review import ReviewCreate, ReviewUpdate, ReviewResponse
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any

router = APIRouter()

@router.post("/", response_model=ReviewResponse)
async def create_review(review: ReviewCreate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Crear nueva reseña (requiere autenticación)"""
    db = database.get_db()
    
    # Verificar que tourist y operator existan
    tourist = db.users.find_one({"_id": ObjectId(review.tourist_id)})
    operator = db.users.find_one({"_id": ObjectId(review.operator_id)})
    
    if not tourist or not operator:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    if tourist.get("role") == "operator":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Los operadores no pueden escribir reseñas")
    
    review_dict = review.dict()
    review_dict["created_at"] = datetime.utcnow()
    review_dict["updated_at"] = datetime.utcnow()
    
    result = db.reviews.insert_one(review_dict)
    
    created_review = db.reviews.find_one({"_id": result.inserted_id})
    created_review["id"] = str(created_review.pop("_id"))
    return created_review

@router.get("/", response_model=List[ReviewResponse])
async def list_reviews(operator_id: str = None, service_name: str = None):
    """Listar reseñas (público)"""
    db = database.get_db()
    
    query = {}
    if operator_id:
        query["operator_id"] = operator_id
    if service_name:
        query["service_name"] = service_name
    
    reviews = db.reviews.find(query).sort("created_at", -1)
    result = []
    for review in reviews:
        review["id"] = str(review.pop("_id"))
        result.append(review)
    return result

@router.get("/{review_id}", response_model=ReviewResponse)
async def get_review(review_id: str):
    """Obtener detalles de una reseña (público)"""
    db = database.get_db()
    
    try:
        review = db.reviews.find_one({"_id": ObjectId(review_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reseña no encontrada")
    
    review["id"] = str(review.pop("_id"))
    return review

@router.get("/operator/{operator_id}/average")
async def get_operator_average_rating(operator_id: str):
    """Obtener promedio de calificación de un operador (público)"""
    db = database.get_db()
    
    reviews = list(db.reviews.find({"operator_id": operator_id}))
    
    if not reviews:
        return {"operator_id": operator_id, "average_rating": 0, "total_reviews": 0}
    
    total_rating = sum(review["rating"] for review in reviews)
    average = total_rating / len(reviews)
    
    return {"operator_id": operator_id, "average_rating": round(average, 2), "total_reviews": len(reviews)}

@router.put("/{review_id}", response_model=ReviewResponse)
async def update_review(review_id: str, review_update: ReviewUpdate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar una reseña (solo quien la creó, requiere autenticación)"""
    db = database.get_db()
    
    try:
        review = db.reviews.find_one({"_id": ObjectId(review_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reseña no encontrada")
    
    if current_user.get("role") == "operator":
        if str(review.get("operator_id")) != str(current_user.get("_id")):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No puedes responder a esta reseña")
        update_data = {}
        if review_update.reply is not None:
            update_data["reply"] = review_update.reply
        else:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Los operadores solo pueden modificar la respuesta")
    else:
        update_data = review_update.dict(exclude_unset=True)
        update_data.pop("reply", None)
        
    update_data["updated_at"] = datetime.utcnow()
    
    db.reviews.update_one({"_id": ObjectId(review_id)}, {"$set": update_data})
    
    updated_review = db.reviews.find_one({"_id": ObjectId(review_id)})
    updated_review["id"] = str(updated_review.pop("_id"))
    return updated_review

@router.delete("/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_review(review_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Eliminar una reseña (requiere autenticación)"""
    db = database.get_db()
    
    try:
        result = db.reviews.delete_one({"_id": ObjectId(review_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reseña no encontrada")
    
    return None
