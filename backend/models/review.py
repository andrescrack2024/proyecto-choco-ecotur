from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class ReviewCreate(BaseModel):
    tourist_id: str
    operator_id: str
    service_name: str
    rating: int = Field(..., ge=1, le=5)
    title: str
    description: str

class ReviewUpdate(BaseModel):
    rating: Optional[int] = Field(None, ge=1, le=5)
    title: Optional[str] = None
    description: Optional[str] = None
    reply: Optional[str] = None

class ReviewResponse(BaseModel):
    id: str
    tourist_id: str
    operator_id: str
    service_name: str
    rating: int
    title: str
    description: str
    reply: Optional[str] = None
    created_at: datetime
    updated_at: datetime
