from fastapi import APIRouter, HTTPException, status, Depends
from config.database import database
from config.jwt import create_token, get_current_user
from models.user import UserCreate, UserUpdate, UserResponse, UserRole, UserStatus, OperatorApprovalRequest, LoginRequest, SocialLoginRequest, VerificationRequest
from bson import ObjectId
from datetime import datetime
from typing import List, Dict, Any
import hashlib
import os

router = APIRouter()

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def send_smtp_email(email_to: str, code: str):
    smtp_host = os.environ.get("SMTP_HOST", "")
    smtp_port_str = os.environ.get("SMTP_PORT", "587")
    smtp_user = os.environ.get("SMTP_USER", "")
    smtp_password = os.environ.get("SMTP_PASSWORD", "")
    smtp_from = os.environ.get("SMTP_FROM", "Tadó Ecotur <no-reply@tadoecotur.com>")
    
    if not smtp_host or not smtp_user or not smtp_password:
        print(f"[WARN] SMTP no configurado. Código para {email_to} no enviado por email: {code}")
        return False
        
    try:
        from email.mime.text import MIMEText
        import smtplib
        
        msg = MIMEText(f"Tu código de verificación de Tadó Ecotur es: {code}")
        msg['Subject'] = "Verificación de Cuenta - Tadó Ecotur"
        msg['From'] = smtp_from
        msg['To'] = email_to
        
        port = int(smtp_port_str)
        server = smtplib.SMTP(smtp_host, port)
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.sendmail(smtp_user, [email_to], msg.as_string())
        server.quit()
        print(f"[INFO] Correo de verificación enviado con éxito a {email_to}")
        return True
    except Exception as e:
        print(f"[ERROR] Fallo al enviar correo SMTP a {email_to}: {e}")
        return False

def send_twilio_sms(phone_to: str, code: str):
    account_sid = os.environ.get("TWILIO_ACCOUNT_SID", "")
    auth_token = os.environ.get("TWILIO_AUTH_TOKEN", "")
    from_number = os.environ.get("TWILIO_PHONE_NUMBER", "")
    
    if not account_sid or not auth_token or not from_number:
        print(f"[WARN] Twilio no configurado. Código SMS para {phone_to} no enviado por SMS: {code}")
        return False
        
    try:
        import httpx
        url = f"https://api.twilio.com/2010-04-01/Accounts/{account_sid}/Messages.json"
        
        data = {
            "From": from_number,
            "To": phone_to,
            "Body": f"Tado Ecotur: Tu codigo de verificacion es {code}"
        }
        
        response = httpx.post(url, data=data, auth=(account_sid, auth_token))
        if response.status_code in [200, 201]:
            print(f"[INFO] SMS de verificación enviado con éxito a {phone_to}")
            return True
        else:
            print(f"[ERROR] Error de Twilio API ({response.status_code}): {response.text}")
            return False
    except Exception as e:
        print(f"[ERROR] Fallo al enviar Twilio SMS a {phone_to}: {e}")
        return False

# ============================================================
# RUTAS FIJAS (deben ir ANTES de /{user_id} para evitar conflictos)
# ============================================================

@router.post("/register", response_model=UserResponse)
async def register_user(user: UserCreate):
    """Registrar nuevo usuario (turista u operador)"""
    db = database.get_db()
    
    # Verificar si el email ya existe
    existing_user = db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email ya registrado")
    
    user_dict = user.dict()
    user_dict["password"] = hash_password(user.password)
    user_dict["created_at"] = datetime.utcnow()
    user_dict["updated_at"] = datetime.utcnow()
    
    # Los operadores comienzan en estado pending
    if user.role == UserRole.OPERATOR:
        user_dict["status"] = UserStatus.PENDING
    
    result = db.users.insert_one(user_dict)
    
    created_user = db.users.find_one({"_id": result.inserted_id})
    created_user["id"] = str(created_user.pop("_id"))
    created_user.pop("password", None)
    return created_user

@router.post("/login")
async def login(login_data: LoginRequest):
    """Login de usuario - devuelve JWT token"""
    db = database.get_db()
    
    user = db.users.find_one({"email": login_data.email})
    if not user or user["password"] != hash_password(login_data.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales inválidas")
    
    # Verificar estado del usuario
    user_status = user.get("status", "active")
    if user_status == "blocked":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Tu cuenta ha sido bloqueada. Contacta al administrador.")
    if user_status == "rejected":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Tu solicitud de operador fue rechazada. Contacta al administrador.")
    
    user_id = str(user.pop("_id"))
    user.pop("password", None)
    
    # Crear JWT token
    token_data = {
        "user_id": user_id,
        "email": login_data.email,
        "role": user.get("role")
    }
    token = create_token(token_data)
    
    return {
        "message": "Login exitoso",
        "token": token,
        "user": {**user, "id": user_id}
    }

@router.post("/send-verification")
async def send_verification(req: VerificationRequest):
    """
    Enviar códigos de verificación reales por Correo (SMTP) y SMS (Twilio)
    """
    import threading
    
    email_thread = threading.Thread(target=send_smtp_email, args=(req.email, req.email_code))
    sms_thread = threading.Thread(target=send_twilio_sms, args=(req.phone, req.phone_code))
    
    email_thread.start()
    sms_thread.start()
    
    return {"message": "Códigos de verificación despachados"}

@router.post("/social-login")
async def social_login(social_data: SocialLoginRequest):
    """Login social de usuario - auto-registra si no existe y devuelve JWT token"""
    db = database.get_db()
    
    email = social_data.email
    full_name = social_data.full_name
    avatar = social_data.avatar
    
    # Realizar verificación real del token si se provee
    if social_data.token:
        import httpx
        provider = social_data.provider.lower()
        if provider == "google" and not social_data.token.startswith("mock-"):
            try:
                # Verificar con Google tokeninfo API
                response = httpx.get(f"https://oauth2.googleapis.com/tokeninfo?id_token={social_data.token}", timeout=5.0)
                if response.status_code == 200:
                    info = response.json()
                    email = info.get("email", email)
                    full_name = info.get("name", full_name)
                    avatar = info.get("picture", avatar)
                else:
                    raise HTTPException(status_code=401, detail="Token de Google inválido o expirado")
            except Exception as e:
                if isinstance(e, HTTPException):
                    raise e
                print(f"[WARN] Error al verificar token de Google: {e}. Procediendo con datos locales.")
        elif provider == "facebook" and not social_data.token.startswith("mock-"):
            try:
                # Verificar con Facebook Graph API
                response = httpx.get(f"https://graph.facebook.com/me?fields=id,name,email,picture&access_token={social_data.token}", timeout=5.0)
                if response.status_code == 200:
                    info = response.json()
                    email = info.get("email", email)
                    full_name = info.get("name", full_name)
                    if "picture" in info and "data" in info["picture"]:
                        avatar = info["picture"]["data"].get("url", avatar)
                else:
                    raise HTTPException(status_code=401, detail="Token de Facebook inválido o expirado")
            except Exception as e:
                if isinstance(e, HTTPException):
                    raise e
                print(f"[WARN] Error al verificar token de Facebook: {e}. Procediendo con datos locales.")
        else:
            print(f"[INFO] Autenticación social simulada (mock token) para {email}")

    user = db.users.find_one({"email": email})
    if not user:
        # Registrar automáticamente como turista
        import uuid
        dummy_password = hash_password(str(uuid.uuid4()))
        new_user = {
            "email": email,
            "full_name": full_name,
            "phone": "",
            "role": UserRole.TOURIST,
            "status": UserStatus.ACTIVE,
            "avatar": avatar or "",
            "password": dummy_password,
            "email_verified": True,
            "phone_verified": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        result = db.users.insert_one(new_user)
        user = db.users.find_one({"_id": result.inserted_id})
        
    # Verificar estado del usuario
    user_status = user.get("status", "active")
    if user_status == "blocked":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Tu cuenta ha sido bloqueada. Contacta al administrador.")
        
    user_id = str(user.pop("_id"))
    user.pop("password", None)
    
    # Crear JWT token
    token_data = {
        "user_id": user_id,
        "email": user["email"],
        "role": user.get("role")
    }
    token = create_token(token_data)
    
    return {
        "message": "Login social exitoso",
        "token": token,
        "user": {**user, "id": user_id}
    }

@router.get("/", response_model=List[UserResponse])
async def list_users(role: str = None, status_filter: str = None):
    """Listar usuarios (filtrar por rol y estado)"""
    db = database.get_db()
    
    query = {}
    if role:
        query["role"] = role
    if status_filter:
        query["status"] = status_filter
    
    users = db.users.find(query)
    result = []
    for user in users:
        user["id"] = str(user.pop("_id"))
        user.pop("password", None)
        result.append(user)
    return result

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Obtener información del usuario actual (requiere autenticación)"""
    db = database.get_db()
    
    try:
        user = db.users.find_one({"_id": ObjectId(current_user["user_id"])})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    user["id"] = str(user.pop("_id"))
    user.pop("password", None)
    return user

@router.get("/pending-operators/")
async def get_pending_operators():
    """Obtener operadores pendientes de aprobación"""
    db = database.get_db()
    
    pending = db.users.find({
        "role": UserRole.OPERATOR,
        "status": UserStatus.PENDING
    })
    
    result = []
    for op in pending:
        op["id"] = str(op.pop("_id"))
        op.pop("password", None)
        result.append(op)
    
    return result

@router.get("/by-role/{role}")
async def get_users_by_role(role: str):
    """Obtener usuarios por rol"""
    db = database.get_db()
    
    users = db.users.find({"role": role})
    result = []
    for user in users:
        user["id"] = str(user.pop("_id"))
        user.pop("password", None)
        result.append(user)
    
    return result

@router.post("/operators/approval")
async def approve_operator(approval: OperatorApprovalRequest, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Admin aprueba o rechaza operador (solo para pending) - requiere autenticación admin"""
    db = database.get_db()
    
    # Verificar que el usuario es admin
    if current_user["role"] != UserRole.ADMIN:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Solo administradores pueden aprobar operadores")
    
    try:
        operator = db.users.find_one({"_id": ObjectId(approval.operator_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not operator:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Operador no encontrado")
    
    if operator.get("role") != UserRole.OPERATOR:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El usuario no es operador")
    
    new_status = UserStatus.ACTIVE if approval.action == "approve" else UserStatus.REJECTED
    
    update_data = {
        "status": new_status,
        "updated_at": datetime.utcnow()
    }
    if approval.reason:
        update_data["rejection_reason"] = approval.reason
    
    db.users.update_one({"_id": ObjectId(approval.operator_id)}, {"$set": update_data})
    
    updated_operator = db.users.find_one({"_id": ObjectId(approval.operator_id)})
    updated_operator["id"] = str(updated_operator.pop("_id"))
    updated_operator.pop("password", None)
    
    return {"message": f"Operador {approval.action}do", "operator": updated_operator}

# ============================================================
# RUTAS CON PARÁMETRO DINÁMICO (deben ir AL FINAL)
# ============================================================

@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    """Obtener detalles de un usuario"""
    db = database.get_db()
    
    try:
        user = db.users.find_one({"_id": ObjectId(user_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    user["id"] = str(user.pop("_id"))
    user.pop("password", None)
    return user

@router.put("/{user_id}", response_model=UserResponse)
async def update_user(user_id: str, user_update: UserUpdate, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Actualizar información de usuario (requiere autenticación)"""
    db = database.get_db()
    
    # Verificar que el usuario está actualizando su propio perfil o es admin
    if current_user["user_id"] != user_id and current_user["role"] != UserRole.ADMIN:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No autorizado")
    
    try:
        user = db.users.find_one({"_id": ObjectId(user_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    update_data = user_update.dict(exclude_unset=True)
    if "password" in update_data:
        update_data["password"] = hash_password(update_data["password"])
    update_data["updated_at"] = datetime.utcnow()
    
    db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
    
    updated_user = db.users.find_one({"_id": ObjectId(user_id)})
    updated_user["id"] = str(updated_user.pop("_id"))
    updated_user.pop("password", None)
    return updated_user

@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: str, current_user: Dict[str, Any] = Depends(get_current_user)):
    """Eliminar usuario (requiere autenticación - solo el propio usuario o admin)"""
    db = database.get_db()
    
    # Verificar permisos
    if current_user["user_id"] != user_id and current_user["role"] != UserRole.ADMIN:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No autorizado")
    
    try:
        result = db.users.delete_one({"_id": ObjectId(user_id)})
    except:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID inválido")
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    
    return None
