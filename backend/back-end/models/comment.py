from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CommentCreate(BaseModel):
    tourist_id: str
    operator_id: str
    service_name: str
    content: str
    reply: Optional[str] = ""

class CommentUpdate(BaseModel):
    content: Optional[str] = None
    reply: Optional[str] = None

class CommentResponse(BaseModel):
    id: str
    tourist_id: str
    operator_id: str
    service_name: str
    content: str
    reply: Optional[str] = ""
    created_at: datetime
    updated_at: datetime
