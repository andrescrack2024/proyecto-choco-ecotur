from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TypingStatusRequest(BaseModel):
    sender_id: str
    receiver_id: str
    is_typing: bool


class MessageCreate(BaseModel):
    sender_id: str  # tourist_id
    receiver_id: str  # operator_id
    content: str

class MessageUpdate(BaseModel):
    content: Optional[str] = None
    read: Optional[bool] = None

class MessageResponse(BaseModel):
    id: str
    sender_id: str
    receiver_id: str
    content: str
    read: bool
    created_at: datetime
    updated_at: datetime
