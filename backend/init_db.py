import os
import sys
from datetime import datetime, timedelta
from pymongo import MongoClient
import hashlib

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def init_database():
    print("============================================================")
    print("🌀 Inicializando la Base de Datos de EcoTur (Tadó Chocó)")
    print("============================================================")
    
    # Conexión local o Atlas a MongoDB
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
    
    # Limpiar colecciones anteriores
    print("\n🧹 Limpiando colecciones existentes...")
    db.users.drop()
    db.services.drop()
    db.reservations.drop()
    db.reviews.drop()
    db.comments.drop()
    db.messages.drop()
    
    # Crear Índices
    print("\n📌 Creando índices de seguridad...")
    db.users.create_index("email", unique=True)
    db.reservations.create_index("operator_id")
    db.reviews.create_index([("tourist_id", 1), ("operator_id", 1), ("service_name", 1)])
    db.comments.create_index("operator_id")
    db.services.create_index("operator_id")
    db.messages.create_index([("sender_id", 1), ("receiver_id", 1)])
    db.messages.create_index([("receiver_id", 1), ("sender_id", 1)])
    db.messages.create_index("created_at")
    db.messages.create_index("sender_id")
    db.messages.create_index("receiver_id")
    db.typing_status.create_index([("sender_id", 1), ("receiver_id", 1)], unique=True)
    
    # Crear usuarios de ejemplo
    print("\n👥 Creando usuarios de ejemplo...")
    now = datetime.utcnow()
    
    # 1. Admin
    admin = {
        "email": "admin@ecotur.com",
        "full_name": "Administrador EcoTur",
        "phone": "3110000000",
        "role": "admin",
        "status": "active",
        "password": hash_password("admin123"),
        "created_at": now,
        "updated_at": now
    }
    admin_result = db.users.insert_one(admin)
    admin_id = str(admin_result.inserted_id)
    print(f"  ✓ Admin creado: {admin_id}")
    
    # 2. Operador 1 - Carlos Montaña
    operator1 = {
        "email": "carlos@ecotur.com",
        "full_name": "Carlos Montaña",
        "phone": "3112223333",
        "role": "operator",
        "status": "active",
        "password": hash_password("operator123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    op1_result = db.users.insert_one(operator1)
    op1_id = str(op1_result.inserted_id)
    print(f"  ✓ Operador 1 (Carlos Montaña) creado: {op1_id}")
    
    # 3. Operador 2 - Juana Emberá
    operator2 = {
        "email": "juana@ecotur.com",
        "full_name": "Juana Emberá",
        "phone": "3118889999",
        "role": "operator",
        "status": "active",
        "password": hash_password("operator123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    op2_result = db.users.insert_one(operator2)
    op2_id = str(op2_result.inserted_id)
    print(f"  ✓ Operador 2 (Juana Emberá) creado: {op2_id}")

    # 4. Operador 3 - Pedro Platina
    operator3 = {
        "email": "pedro@ecotur.com",
        "full_name": "Pedro Platina",
        "phone": "3114445555",
        "role": "operator",
        "status": "active",
        "password": hash_password("operator123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    op3_result = db.users.insert_one(operator3)
    op3_id = str(op3_result.inserted_id)
    print(f"  ✓ Operador 3 (Pedro Platina) creado: {op3_id}")

    # 5. Operador 4 (Pendiente de aprobación)
    operator4 = {
        "email": "maria@ecotur.com",
        "full_name": "María Rivera",
        "phone": "3117774444",
        "role": "operator",
        "status": "pending",
        "password": hash_password("operator123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    op4_result = db.users.insert_one(operator4)
    op4_id = str(op4_result.inserted_id)
    print(f"  ✓ Operador 4 (María Rivera - Pendiente) creado: {op4_id}")
    
    # 6. Turista 1 - Juan Pérez
    tourist1 = {
        "email": "juan@example.com",
        "full_name": "Juan Pérez",
        "phone": "3115551111",
        "role": "tourist",
        "status": "active",
        "password": hash_password("tourist123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    t1_result = db.users.insert_one(tourist1)
    t1_id = str(t1_result.inserted_id)
    print(f"  ✓ Turista 1 creado: {t1_id}")
    
    # 7. Turista 2 - Sofía García
    tourist2 = {
        "email": "sofia@example.com",
        "full_name": "Sofía García",
        "phone": "3115552222",
        "role": "tourist",
        "status": "active",
        "password": hash_password("tourist123"),
        "avatar": "",
        "created_at": now,
        "updated_at": now
    }
    t2_result = db.users.insert_one(tourist2)
    t2_id = str(t2_result.inserted_id)
    print(f"  ✓ Turista 2 creado: {t2_id}")
    
    # Crear los 6 servicios de ejemplo vinculados a operadores reales
    print("\n🏷️ Creando publicaciones en la colección 'services'...")
    services_to_create = [
        {
            "operator_id": op2_id, # Juana Emberá
            "name": "Tejido Emberá",
            "description": "Descubre artesanías auténticas y saberes milenarios. Una inmersión total en la cultura viva de nuestras comunidades.",
            "price": 150000.0,
            "location": "Resguardo Emberá Tadó",
            "available": True
        },
        {
            "operator_id": op1_id, # Carlos Montaña
            "name": "Balneario Panzica",
            "description": "Sumérgete en la selva tropical. Disfruta de aguas cristalinas, senderos ecológicos y la naturaleza más pura del Chocó.",
            "price": 85000.0,
            "location": "Panzica, Tadó",
            "available": True
        },
        {
            "operator_id": op2_id, # Juana Emberá
            "name": "Ruta Cultural",
            "description": "Un encuentro genuino con las comunidades. Historia, tradición oral, gastronomía y la magia inconfundible de nuestra gente.",
            "price": 110000.0,
            "location": "Centro Histórico de Tadó",
            "available": True
        },
        {
            "operator_id": op3_id, # Pedro Platina
            "name": "Ruta de la Platina",
            "description": "Vive la experiencia minera ancestral. Aprende sobre el lavado de oro y platina utilizando técnicas tradicionales.",
            "price": 120000.0,
            "location": "Zonas mineras de Tadó",
            "available": True
        },
        {
            "operator_id": op3_id, # Pedro Platina
            "name": "Catedral de Tadó",
            "description": "Conoce el patrimonio arquitectónico y la fascinante historia colonial guardada por la iglesia de San Antonio de Padua.",
            "price": 30000.0,
            "location": "Plaza Principal de Tadó",
            "available": True
        },
        {
            "operator_id": op1_id, # Carlos Montaña
            "name": "Navegación San Juan",
            "description": "Recorre el imponente río San Juan al atardecer. Observación de flora, fauna y paisajes majestuosos.",
            "price": 90000.0,
            "location": "Río San Juan, Tadó",
            "available": True
        }
    ]
    
    for s in services_to_create:
        s["created_at"] = now
        s["updated_at"] = now
        db.services.insert_one(s)
    print("  ✓ Las 6 publicaciones creadas y enlazadas a operadores reales.")

    # Crear reservas de ejemplo
    print("\n📅 Creando reservas de ejemplo...")
    check_in = now + timedelta(days=10)
    check_out = now + timedelta(days=12)
    
    reservation = {
        "tourist_id": t1_id,
        "operator_id": op1_id,
        "service_name": "Balneario Panzica",
        "service_description": "Sumérgete en la selva tropical. Disfruta de aguas cristalinas, senderos ecológicos y la naturaleza más pura del Chocó.",
        "check_in": check_in,
        "check_out": check_out,
        "number_of_people": 4,
        "total_price": 340000.00,
        "special_requests": "[Método de pago: pse] Alérgico a frutos secos",
        "status": "confirmed",
        "created_at": now,
        "updated_at": now
    }
    db.reservations.insert_one(reservation)
    print("  ✓ Reserva de prueba creada.")
    
    # Crear reseñas de ejemplo
    print("\n⭐ Creando reseñas de ejemplo...")
    review = {
        "tourist_id": t1_id,
        "operator_id": op1_id,
        "service_name": "Balneario Panzica",
        "rating": 5,
        "title": "Experiencia extraordinaria",
        "description": "El guía fue muy profesional y conocedor. La vista y el agua cristalina fueron espectaculares. Definitivamente volvería a contratar este servicio.",
        "created_at": now,
        "updated_at": now
    }
    db.reviews.insert_one(review)
    print("  ✓ Reseña de prueba creada.")
    
    # Crear comentarios de ejemplo
    print("\n💬 Creando comentarios de ejemplo...")
    comment = {
        "tourist_id": t2_id,
        "operator_id": op1_id,
        "service_name": "Balneario Panzica",
        "content": "¿Incluye equipo de seguridad completo? ¿Cuál es el nivel de dificultad?",
        "reply": "Hola Sofía, sí incluye chalecos de seguridad y el nivel es muy bajo, apto para toda la familia.",
        "created_at": now,
        "updated_at": now
    }
    db.comments.insert_one(comment)
    print("  ✓ Comentario de prueba creado.")
    
    # Crear mensajes de ejemplo
    print("\n✉️ Creando mensajes de ejemplo...")
    message = {
        "sender_id": t1_id,
        "receiver_id": op1_id,
        "content": "¿Disponible para el 25 de junio para una excursión?",
        "read": False,
        "created_at": now,
        "updated_at": now
    }
    db.messages.insert_one(message)
    
    message2 = {
        "sender_id": op1_id,
        "receiver_id": t1_id,
        "content": "Claro, cuéntame más detalles sobre el grupo y las fechas exactas.",
        "read": False,
        "created_at": now + timedelta(hours=2),
        "updated_at": now + timedelta(hours=2)
    }
    db.messages.insert_one(message2)
    print("  ✓ Hilo de mensajes creado.")
    
    # Imprimir resumen
    print("\n" + "="*60)
    print("✅ Base de datos inicializada correctamente")
    print("="*60)
    print("\n📊 Datos de ejemplo creados:")
    print(f"\n  Administrador:")
    print(f"    Email: admin@ecotur.com")
    print(f"    Contraseña: admin123")
    
    print(f"\n  Operador 1 (Carlos Montaña - Activo):")
    print(f"    Email: carlos@ecotur.com")
    print(f"    Contraseña: operator123")
    
    print(f"\n  Operador 2 (Juana Emberá - Activo):")
    print(f"    Email: juana@ecotur.com")
    print(f"    Contraseña: operator123")

    print(f"\n  Operador 3 (Pedro Platina - Activo):")
    print(f"    Email: pedro@ecotur.com")
    print(f"    Contraseña: operator123")
    
    print(f"\n  Operador 4 (María Rivera - Pendiente):")
    print(f"    Email: maria@ecotur.com")
    print(f"    Contraseña: operator123")
    
    print(f"\n  Turista 1:")
    print(f"    Email: juan@example.com")
    print(f"    Contraseña: tourist123")
    
    print(f"\n  Turista 2:")
    print(f"    Email: sofia@example.com")
    print(f"    Contraseña: tourist123")
    
    print("\n🔑 Credenciales de prueba guardadas. Úsalas en la API!")
    
    client.close()

if __name__ == "__main__":
    try:
        init_database()
    except Exception as e:
        print(f"\n❌ Error durante la inicialización: {e}")
        print("\nAsegúrate de que MongoDB está corriendo en mongodb://localhost:27017")
        sys.exit(1)
