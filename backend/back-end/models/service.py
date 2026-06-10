from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class ServiceCreate(BaseModel):
    operator_id: str
    name: str
    description: str
    price: float = Field(..., ge=0)
    location: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    image: Optional[str] = None
    available: bool = True

class ServiceUpdate(BaseModel):
    operator_id: Optional[str] = None
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = Field(None, ge=0)
    location: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    image: Optional[str] = None
    available: Optional[bool] = None

class ServiceResponse(BaseModel):
    id: str
    operator_id: str
    name: str
    description: str
    price: float
    location: Optional[str]
    latitude: Optional[float]
    longitude: Optional[float]
    image: Optional[str]
    available: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
