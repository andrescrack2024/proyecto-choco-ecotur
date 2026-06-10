#!/usr/bin/env python3
"""
Script de inicialización de la base de datos con datos de ejemplo.
Ejecutar: python init_db.py
"""

import sys
from datetime import datetime, timedelta
from pymongo import MongoClient
import hashlib

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def init_database():
    """Inicializar la base de datos con datos de ejemplo"""
    
    # Conectar a MongoDB local o Atlas
    import os
    mongo_uri = os.environ.get("MONGO_URI", "mongodb://localhost:27017")
    db_name = "ecotur_db"
    if "localhost" not in mongo_uri and "/" in mongo_uri.split("://")[-1]:
        path_part = mongo_uri.split("://")[-1].split("/")[-1]
        if "?" in path_part:
            path_part = path_part.split("?")[0]
        if path_part:
            db_name = path_part
            
    client = MongoClient(mongo_uri)
    db = client[db_name]
    
    print("🗄️  Inicializando base de datos EcoTur...")
    
    # Limpiar colecciones existentes
    print("🧹 Limpiando colecciones existentes...")
    for collection in db.list_collection_names():
        db[collection].drop()
    
    # Crear índices
    print("📋 Creando índices...")
    db.users.create_index("email", unique=True)
    db.reservations.create_index("tourist_id")
    db.reservations.create_index("operator_id")
    db.reviews.create_index([("tourist_id", 1), ("operator_id", 1), ("service_name", 1)], unique=True)
    db.comments.create_index("operator_id")
    db.messages.create_index([("sender_id", 1), ("receiver_id", 1)])
    db.messages.create_index([("receiver_id", 1), ("sender_id", 1)])
    db.messages.create_index("created_at")
    db.messages.create_index("sender_id")
    db.messages.create_index("receiver_id")
    db.typing_status.create_index([("sender_id", 1), ("receiver_id", 1)], unique=True)
    db.services.create_index("operator_id")
    db.services.create_index("name")
    
    # Crear usuarios de ejemplo
    print("👥 Creando usuarios de ejemplo...")
    
    now = datetime.utcnow()
    
    # Admin
    admin = {
        "email": "admin@ecotur.com",
        "full_name": "Administrador EcoTur",
        "phone": "0000000000",
        "role": "admin",
        "status": "active",
        "password": hash_password("admin123"),
        "created_at": now,
        "updated_at": now
    }
    admin_result = db.users.insert_one(admin)
    admin_id = str(admin_result.inserted_id)
    print(f"  ✓ Admin creado: {admin_id}")
    
    # Operador 1 (Activo)
    operator1 = {
        "email": "carlos@ecotur.com",
        "full_name": "Carlos Montaña",
        "phone": "3112223333",
        "role": "operator",
        "status": "active",
        "password": hash_password("operator123"),
        "created_at": now,
        "updated_at": now
    }
    op1_result = db.users.insert_one(operator1)
    op1_id = str(op1_result.inserted_id)
    print(f"  ✓ Operador 1 creado: {op1_id}")

    # Crear servicio de ejemplo para Operador 1
    print("\n🏷️  Creando servicio de ejemplo para Operador 1...")
    service_example = {
        "operator_id": op1_id,
        "name": "Senderismo en la Montaña",
        "description": "Tour guiado de 6 horas por los picos más altos de la región",
        "price": 65.0,
        "location": "Sierra Verde",
        "available": True,
        "created_at": now,
        "updated_at": now
    }
    svc_result = db.services.insert_one(service_example)
    svc_id = str(svc_result.inserted_id)
    print(f"  ✓ Servicio creado: {svc_id}")
    
    # Operador 2 (Pendiente)
    operator2 = {
        "email": "maria@ecotur.com",
        "full_name": "María Rivera",
        "phone": "3117774444",
        "role": "operator",
        "status": "pending",
        "password": hash_password("operator123"),
        "created_at": now,
        "updated_at": now
    }
    op2_result = db.users.insert_one(operator2)
    op2_id = str(op2_result.inserted_id)
    print(f"  ✓ Operador 2 creado (pendiente): {op2_id}")
    
    # Turista 1
    tourist1 = {
        "email": "juan@example.com",
        "full_name": "Juan Pérez",
        "phone": "3115551111",
        "role": "tourist",
        "status": "active",
        "password": hash_password("tourist123"),
        "created_at": now,
        "updated_at": now
    }
    t1_result = db.users.insert_one(tourist1)
    t1_id = str(t1_result.inserted_id)
    print(f"  ✓ Turista 1 creado: {t1_id}")
    
    # Turista 2
    tourist2 = {
        "email": "sofia@example.com",
        "full_name": "Sofía García",
        "phone": "3115552222",
        "role": "tourist",
        "status": "active",
        "password": hash_password("tourist123"),
        "created_at": now,
        "updated_at": now
    }
    t2_result = db.users.insert_one(tourist2)
    t2_id = str(t2_result.inserted_id)
    print(f"  ✓ Turista 2 creado: {t2_id}")
    
    # Crear reservas de ejemplo
    print("\n📅 Creando reservas de ejemplo...")
    
    check_in = now + timedelta(days=10)
    check_out = now + timedelta(days=12)
    
    reservation = {
        "tourist_id": t1_id,
        "operator_id": op1_id,
        "service_name": "Senderismo en la Montaña",
        "service_description": "Tour guiado de 6 horas por los picos más altos de la región",
        "check_in": check_in,
        "check_out": check_out,
        "number_of_people": 4,
        "total_price": 250.00,
        "special_requests": "Alérgico a frutos secos",
        "status": "confirmed",
        "created_at": now,
        "updated_at": now
    }
    res_result = db.reservations.insert_one(reservation)
    res_id = str(res_result.inserted_id)
    print(f"  ✓ Reserva creada: {res_id}")
    
    # Crear reseñas de ejemplo
    print("\n⭐ Creando reseñas de ejemplo...")
    
    review = {
        "tourist_id": t1_id,
        "operator_id": op1_id,
        "service_name": "Senderismo en la Montaña",
        "rating": 5,
        "title": "Experiencia extraordinaria",
        "description": "El guía fue muy profesional y conocedor. La vista desde la cima fue espectacular. Definitivamente volvería a contratar este servicio.",
        "created_at": now,
        "updated_at": now
    }
    review_result = db.reviews.insert_one(review)
    review_id = str(review_result.inserted_id)
    print(f"  ✓ Reseña creada: {review_id}")
    
    # Crear comentarios de ejemplo
    print("\n💬 Creando comentarios de ejemplo...")
    
    comment = {
        "tourist_id": t2_id,
        "operator_id": op1_id,
        "service_name": "Kayaking en el Río",
        "content": "¿Incluye equipo de seguridad completo? ¿Cuál es el nivel de dificultad?",
        "created_at": now,
        "updated_at": now
    }
    comment_result = db.comments.insert_one(comment)
    comment_id = str(comment_result.inserted_id)
    print(f"  ✓ Comentario creado: {comment_id}")
    
    # Crear mensajes de ejemplo
    print("\n✉️  Creando mensajes de ejemplo...")
    
    message = {
        "sender_id": t1_id,
        "receiver_id": op1_id,
        "content": "¿Disponible para el 25 de junio para una excursión?",
        "read": False,
        "created_at": now,
        "updated_at": now
    }
    msg_result = db.messages.insert_one(message)
    msg_id = str(msg_result.inserted_id)
    print(f"  ✓ Mensaje creado: {msg_id}")
    
    message2 = {
        "sender_id": op1_id,
        "receiver_id": t1_id,
        "content": "Claro, cuéntame más detalles sobre el grupo y las fechas exactas.",
        "read": False,
        "created_at": now + timedelta(hours=2),
        "updated_at": now + timedelta(hours=2)
    }
    msg2_result = db.messages.insert_one(message2)
    msg2_id = str(msg2_result.inserted_id)
    print(f"  ✓ Mensaje creado: {msg2_id}")
    
    # Imprimir resumen
    print("\n" + "="*60)
    print("✅ Base de datos inicializada correctamente")
    print("="*60)
    print("\n📊 Datos de ejemplo creados:")
    print(f"\n  Administrador:")
    print(f"    Email: admin@ecotur.com")
    print(f"    Contraseña: admin123")
    print(f"    ID: {admin_id}")
    
    print(f"\n  Operador 1 (Activo):")
    print(f"    Email: carlos@ecotur.com")
    print(f"    Contraseña: operator123")
    print(f"    ID: {op1_id}")
    
    print(f"\n  Operador 2 (Pendiente):")
    print(f"    Email: maria@ecotur.com")
    print(f"    Contraseña: operator123")
    print(f"    ID: {op2_id}")
    
    print(f"\n  Turista 1:")
    print(f"    Email: juan@example.com")
    print(f"    Contraseña: tourist123")
    print(f"    ID: {t1_id}")
    
    print(f"\n  Turista 2:")
    print(f"    Email: sofia@example.com")
    print(f"    Contraseña: tourist123")
    print(f"    ID: {t2_id}")
    
    print("\n🔑 Credenciales de prueba guardadas. Úsalas en la API!")
    print("\n💡 Próximos pasos:")
    print("  1. Ejecutar: python main.py")
    print("  2. Abrir: http://localhost:8000/api/docs")
    print("  3. Probar endpoints con las credenciales anterior")
    
    client.close()

if __name__ == "__main__":
    try:
        init_database()
    except Exception as e:
        print(f"\n❌ Error durante la inicialización: {e}")
        print("\nAsegúrate de que MongoDB está corriendo en mongodb://localhost:27017")
        sys.exit(1)
