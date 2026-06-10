from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class ReservationStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class ReservationCreate(BaseModel):
    tourist_id: str
    operator_id: str
    service_name: str
    service_description: str
    check_in: datetime
    check_out: datetime
    number_of_people: int
    total_price: float
    special_requests: Optional[str] = None

class ReservationUpdate(BaseModel):
    status: Optional[ReservationStatus] = None
    special_requests: Optional[str] = None

class ReservationResponse(BaseModel):
    id: str
    tourist_id: str
    operator_id: str
    service_name: str
    check_in: datetime
    check_out: datetime
    number_of_people: int
    total_price: float
    status: ReservationStatus
    created_at: datetime
    updated_at: datetime
