from pydantic import BaseModel, EmailStr
from typing import Optional
from enum import Enum
from datetime import datetime
from bson import ObjectId

class UserRole(str, Enum):
    ADMIN = "admin"
    OPERATOR = "operator"
    TOURIST = "tourist"

class UserStatus(str, Enum):
    ACTIVE = "active"
    PENDING = "pending"  # Para operadores esperando aprobación
    REJECTED = "rejected"
    BLOCKED = "blocked"

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    phone: str
    role: UserRole
    status: UserStatus = UserStatus.ACTIVE
    avatar: Optional[str] = ""
    email_verified: Optional[bool] = False
    phone_verified: Optional[bool] = False

class UserCreate(UserBase):
    password: str
    
class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    phone: Optional[str] = None
    password: Optional[str] = None
    avatar: Optional[str] = None
    status: Optional[UserStatus] = None

class UserResponse(UserBase):
    id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class OperatorApprovalRequest(BaseModel):
    operator_id: str
    action: str  # "approve" o "reject"
    reason: Optional[str] = None

class SocialLoginRequest(BaseModel):
    email: EmailStr
    full_name: str
    provider: str
    avatar: Optional[str] = ""
    token: Optional[str] = ""

class VerificationRequest(BaseModel):
    email: EmailStr
    phone: str
    email_code: str
    phone_code: str


