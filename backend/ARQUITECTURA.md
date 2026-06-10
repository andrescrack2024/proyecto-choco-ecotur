# 🏗️ ARQUITECTURA DEL SISTEMA - EcoTur API

## 📐 Diagrama General de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTES                                  │
├──────────────────────────┬──────────────────────────────────────┤
│  Frontend Web            │      Swagger UI / ReDoc              │
│  (index.html)            │   (Documentación Interactiva)        │
│                          │                                       │
│  - Forms Dinámicos       │   - Prueba de endpoints              │
│  - Respuestas JSON       │   - Modelos de datos                 │
│  - Interfaz Moderna      │   - Códigos de estado                │
└──────────┬───────────────┴──────────────────────┬────────────────┘
           │                                      │
           └──────────────────┬───────────────────┘
                              │
                    HTTP / HTTPS (Port 8000)
                              │
           ┌──────────────────▼───────────────────┐
           │        FastAPI Application           │
           │      (main.py)                       │
           ├──────────────────────────────────────┤
           │  CORS Middleware                     │
           │  Request/Response Handlers           │
           └──────────────────┬───────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
   ┌────────────┐  ┌────────────────┐  ┌──────────────┐
   │  Routers   │  │  Routers       │  │  Routers     │
   ├────────────┤  ├────────────────┤  ├──────────────┤
   │ Users      │  │ Reservations   │  │ Reviews      │
   │ (11 end.)  │  │ (5 end.)       │  │ (6 end.)     │
   └──────┬─────┘  └────────┬───────┘  └────────┬─────┘
          │                 │                    │
          └─────────────────┼────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
   ┌────────────┐  ┌────────────────┐  ┌──────────────┐
   │  Routers   │  │  Routers       │  │  Database    │
   ├────────────┤  ├────────────────┤  ├──────────────┤
   │ Comments   │  │ Messages       │  │ Connection   │
   │ (5 end.)   │  │ (8 end.)       │  │ (config/)    │
   └────────────┘  └────────────────┘  └────────┬─────┘
                                                │
                                    ┌───────────▼───────────┐
                                    │  MongoDB Database     │
                                    ├───────────────────────┤
                                    │ Collections:          │
                                    │  - users              │
                                    │  - reservations       │
                                    │  - reviews            │
                                    │  - comments           │
                                    │  - messages           │
                                    └───────────────────────┘
```

---

## 🔄 Flujo de Solicitud HTTP

```
1. Cliente (Web/Postman/cURL)
   ↓
2. Solicitud HTTP → FastAPI (main.py)
   ↓
3. Router específico (users.py, reservations.py, etc)
   ↓
4. Endpoint handler (función async)
   ↓
5. Validación con Pydantic (models/)
   ↓
6. Operación en BD (services/)
   ↓
7. MongoDB (Create, Read, Update, Delete)
   ↓
8. Respuesta JSON → Cliente
   ↓
9. Renderización en Frontend
```

---

## 📊 Estructura de Datos - Relaciones

```
Users (admin, operator, tourist)
  │
  ├─→ Reservations (tourist_id, operator_id)
  │     └─→ Reviews (sobre la reserva)
  │     └─→ Comments (preguntas sobre servicio)
  │
  └─→ Messages (sender_id, receiver_id)
        └─→ Conversaciones

Operators
  │
  ├─→ Services (implícito en Reviews/Comments)
  │     └─→ Reviews (rating 1-5)
  │     └─→ Comments (feedback)
  │
  └─→ Reservations (operador que ofrece)
```

---

## 🧩 Componentes Principales

### 1. Frontend Layer
```
front-end/index.html
├── HTML Structure
├── CSS Styling (Modern gradient design)
└── JavaScript (Fetch API)
    ├── Event Listeners
    ├── Form Handling
    └── Response Display
```

### 2. API Layer (FastAPI)
```
main.py
├── CORS Middleware
├── Event Handlers (startup/shutdown)
├── Routes Registration
└── Health Check

services/
├── users.py (11 endpoints)
├── reservations.py (5 endpoints)
├── reviews.py (6 endpoints)
├── comments.py (5 endpoints)
└── messages.py (8 endpoints)
```

### 3. Data Model Layer (Pydantic)
```
models/
├── user.py
│   ├── UserRole (enum)
│   ├── UserStatus (enum)
│   ├── UserCreate
│   ├── UserUpdate
│   ├── UserResponse
│   └── OperatorApprovalRequest
├── reservation.py
│   ├── ReservationStatus
│   ├── ReservationCreate
│   ├── ReservationUpdate
│   └── ReservationResponse
├── review.py
├── comment.py
└── message.py
```

### 4. Database Layer (MongoDB)
```
config/database.py
├── MongoDatabase class
├── Connection management
├── get_db() helper
└── Index creation
```

---

## 🔐 Seguridad - Capas de Validación

```
Request
  ↓
CORS Validation
  ↓
Content-Type Check
  ↓
Pydantic Model Validation
  ├── Email format
  ├── Phone format
  ├── String length
  └── Enum values
  ↓
Business Logic Validation
  ├── User exists check
  ├── Email uniqueness
  ├── Role/Status compatibility
  └── Password hashing
  ↓
Database Operation
```

---

## 📈 Flujo de Datos - Ejemplo: Crear Reseña

```
1. Usuario Web llena form y envía POST /api/reviews/
   {
     "tourist_id": "...",
     "operator_id": "...",
     "service_name": "...",
     "rating": 5,
     "title": "...",
     "description": "..."
   }

2. FastAPI recibe en reviews.py → create_review()

3. Validación Pydantic:
   - Verifica tipos
   - Verifica rangos (rating 1-5)
   - Valida formato strings

4. Lógica de negocio:
   - Verifica que tourist existe en BD
   - Verifica que operator existe en BD
   - Verifica que no existe reseña previa
   - Genera timestamps
   - Hashea ID a ObjectId

5. MongoDB insert_one():
   db.reviews.insert_one({
     "tourist_id": "...",
     "operator_id": "...",
     "service_name": "...",
     "rating": 5,
     "title": "...",
     "description": "...",
     "created_at": datetime.utcnow(),
     "updated_at": datetime.utcnow(),
     "_id": ObjectId("...")
   })

6. Response JSON:
   {
     "id": "...",
     "tourist_id": "...",
     "rating": 5,
     ...
     "created_at": "2026-05-19T10:30:00",
     ...
   }

7. Frontend muestra respuesta formateada
```

---

## 🎯 Roles y Permisos

```
ADMIN (Administrador)
├─ Crear usuarios
├─ Leer todos los datos
├─ Actualizar cualquier usuario
├─ Eliminar usuarios
├─ Aprobar/Rechazar operadores
└─ Moderar contenido (comentarios/reseñas)

OPERATOR (Operador)
├─ Ver mis datos
├─ Actualizar mis datos
├─ Crear servicios (implícito)
├─ Ver mis reservas
├─ Ver mis reseñas y promedio
├─ Ver comentarios en mis servicios
└─ Recibir y enviar mensajes

TOURIST (Turista)
├─ Ver mi perfil
├─ Actualizar mi perfil
├─ Crear reservas
├─ Dejar reseñas
├─ Dejar comentarios
├─ Enviar mensajes
└─ Ver historial de reservas
```

---

## 🔄 Estados y Transiciones

### Estados de Usuario
```
PENDING (Operador nuevo)
  ↓
Admin: Aprobar → ACTIVE
       Rechazar → REJECTED

ACTIVE
  ↓
Admin: Bloquear → BLOCKED
```

### Estados de Reserva
```
PENDING (Creada)
  ↓
Operador: Confirmar → CONFIRMED
          Cancelar → CANCELLED

CONFIRMED
  ↓
Turista: Completar → COMPLETED
         Cancelar → CANCELLED
```

---

## 📊 Métricas y Agregaciones

```
Promedio de Calificación
  source: reviews collection
  operation: avg(rating)
  group_by: operator_id
  query: db.reviews.find({"operator_id": id})
         .aggregate([{"$group": {"_id": null, "avg": {"$avg": "$rating"}}}])

Total de Reseñas por Operador
  source: reviews collection
  operation: count(*)
  group_by: operator_id

Mensajes No Leídos
  source: messages collection
  operation: count(*)
  filter: read = false AND receiver_id = user_id
```

---

## 🚀 Deployment - Arquitectura de Producción

```
┌──────────────────────────────────────────┐
│           Load Balancer (Nginx)          │
└─────────────────┬──────────────────────┘
                  │
        ┌─────────┴──────────┐
        ▼                    ▼
   ┌─────────────┐   ┌─────────────┐
   │ FastAPI 1   │   │ FastAPI 2   │ (Multiple instances)
   │ (Port 8000) │   │ (Port 8001) │
   └──────┬──────┘   └──────┬──────┘
          │                 │
          └────────┬────────┘
                   ▼
          ┌──────────────────┐
          │  MongoDB Cluster │
          │  (Replication)   │
          │  (Sharding)      │
          └──────────────────┘
```

---

## 📝 Componentes del Proyecto - Checklist

```
✓ Backend
  ✓ FastAPI framework
  ✓ 34 endpoints
  ✓ Pydantic models
  ✓ MongoDB integration
  ✓ Error handling

✓ Frontend
  ✓ HTML interface
  ✓ JavaScript client
  ✓ Responsive design
  ✓ Form handling

✓ Database
  ✓ MongoDB setup
  ✓ Collections
  ✓ Indexes
  ✓ Validation

✓ Documentation
  ✓ API docs
  ✓ Swagger UI
  ✓ README
  ✓ Guides

✓ Tools
  ✓ Init script
  ✓ Start scripts
  ✓ Requirements file
  ✓ Config files
```

---

## 🎓 Patrones de Diseño Utilizados

1. **MVC Pattern**
   - Models: Pydantic definitions
   - Views: Response objects
   - Controllers: Route handlers

2. **Repository Pattern**
   - Database layer separation
   - Query abstraction

3. **Dependency Injection**
   - FastAPI dependencies
   - Database connection

4. **Factory Pattern**
   - MongoDatabase singleton
   - Router factories

5. **Observer Pattern**
   - Startup/shutdown events
   - Request/response lifecycle

---

**Versión**: 1.0.0  
**Arquitectura Versión**: 1.0  
**Última actualización**: Mayo 19, 2026
