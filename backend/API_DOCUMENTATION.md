# EcoTur API - Mapeo de Endpoints

## Información General
- **Base URL**: `http://localhost:8000/api`
- **Documentación Swagger**: `http://localhost:8000/api/docs`
- **Documentación ReDoc**: `http://localhost:8000/api/redoc`
- **Health Check**: `GET /api/health`

---

## 1. GESTIÓN DE USUARIOS (`/users`)

### 1.1 Registrar Usuario
- **Endpoint**: `POST /users/register`
- **Descripción**: Registrar nuevo usuario (turista, operador o administrador)
- **Rol**: Público
- **Body**:
```json
{
  "email": "usuario@example.com",
  "full_name": "Juan Pérez",
  "phone": "1234567890",
  "role": "tourist",  // "tourist", "operator", "admin"
  "password": "securepassword123"
}
```
- **Respuesta (201)**:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "email": "usuario@example.com",
  "full_name": "Juan Pérez",
  "phone": "1234567890",
  "role": "tourist",
  "status": "active",
  "created_at": "2026-05-19T10:30:00",
  "updated_at": "2026-05-19T10:30:00"
}
```

### 1.2 Listar Usuarios
- **Endpoint**: `GET /users/`
- **Descripción**: Listar todos los usuarios (con filtros opcionales)
- **Parámetros Query**:
  - `role` (opcional): "tourist", "operator", "admin"
  - `status_filter` (opcional): "active", "pending", "rejected", "blocked"
- **Ejemplo**: `GET /users/?role=operator&status_filter=pending`
- **Respuesta (200)**: Array de UserResponse

### 1.3 Obtener Usuario
- **Endpoint**: `GET /users/{user_id}`
- **Descripción**: Obtener detalles de un usuario específico
- **Parámetros Path**:
  - `user_id`: ID de MongoDB del usuario
- **Respuesta (200)**: UserResponse

### 1.4 Actualizar Usuario
- **Endpoint**: `PUT /users/{user_id}`
- **Descripción**: Actualizar información de usuario
- **Body** (todos opcionales):
```json
{
  "email": "newemail@example.com",
  "full_name": "Nuevo Nombre",
  "phone": "9876543210",
  "password": "newpassword123"
}
```
- **Respuesta (200)**: UserResponse actualizado

### 1.5 Eliminar Usuario
- **Endpoint**: `DELETE /users/{user_id}`
- **Descripción**: Eliminar un usuario (solo admin)
- **Respuesta (204)**: Sin contenido

### 1.6 Login de Usuario
- **Endpoint**: `POST /users/login`
- **Descripción**: Autenticar usuario y obtener información
- **Parámetros Query**:
  - `email`: Email del usuario
  - `password`: Contraseña del usuario
- **Ejemplo**: `POST /users/login?email=usuario@example.com&password=securepassword123`
- **Respuesta (200)**:
```json
{
  "message": "Login exitoso",
  "user": { /* UserResponse */ }
}
```

### 1.7 Obtener Operadores Pendientes de Aprobación
- **Endpoint**: `GET /users/pending-operators/`
- **Descripción**: Obtener lista de operadores pendientes de aprobación (admin)
- **Respuesta (200)**: Array de UserResponse

### 1.8 Obtener Usuarios por Rol
- **Endpoint**: `GET /users/by-role/{role}`
- **Descripción**: Obtener todos los usuarios de un rol específico
- **Parámetros Path**:
  - `role`: "tourist", "operator", "admin"
- **Respuesta (200)**: Array de UserResponse

### 1.9 Aprobar/Rechazar Operador
- **Endpoint**: `POST /users/operators/approval`
- **Descripción**: Admin aprueba o rechaza operador
- **Body**:
```json
{
  "operator_id": "507f1f77bcf86cd799439011",
  "action": "approve",  // "approve" o "reject"
  "reason": "Documentos incompletos"  // Opcional, requerido si action es "reject"
}
```
- **Respuesta (200)**:
```json
{
  "message": "Operador aprobado",
  "operator": { /* UserResponse actualizado */ }
}
```

---

## 2. MOTOR DE RESERVAS (`/reservations`)

### 2.1 Crear Reserva
- **Endpoint**: `POST /reservations/`
- **Descripción**: Crear nueva reserva de turista a operador
- **Body**:
```json
{
  "tourist_id": "507f1f77bcf86cd799439011",
  "operator_id": "507f1f77bcf86cd799439012",
  "service_name": "Senderismo en la Montaña",
  "service_description": "Tour guiado de 6 horas",
  "check_in": "2026-06-01T08:00:00",
  "check_out": "2026-06-01T14:00:00",
  "number_of_people": 4,
  "total_price": 200.50,
  "special_requests": "Alérgico a frutos secos"
}
```
- **Respuesta (201)**: ReservationResponse

### 2.2 Listar Reservas
- **Endpoint**: `GET /reservations/`
- **Descripción**: Listar reservas con filtros opcionales
- **Parámetros Query**:
  - `tourist_id` (opcional): ID del turista
  - `operator_id` (opcional): ID del operador
  - `status` (opcional): "pending", "confirmed", "cancelled", "completed"
- **Ejemplo**: `GET /reservations/?operator_id=507f1f77bcf86cd799439012&status=confirmed`
- **Respuesta (200)**: Array de ReservationResponse

### 2.3 Obtener Reserva
- **Endpoint**: `GET /reservations/{reservation_id}`
- **Descripción**: Obtener detalles de una reserva específica
- **Respuesta (200)**: ReservationResponse

### 2.4 Actualizar Reserva
- **Endpoint**: `PUT /reservations/{reservation_id}`
- **Descripción**: Actualizar estado o detalles de reserva
- **Body** (todos opcionales):
```json
{
  "status": "confirmed",  // "confirmed", "cancelled", "completed"
  "special_requests": "Nuevas instrucciones"
}
```
- **Respuesta (200)**: ReservationResponse actualizada

### 2.5 Cancelar Reserva
- **Endpoint**: `DELETE /reservations/{reservation_id}`
- **Descripción**: Cancelar una reserva
- **Respuesta (204)**: Sin contenido

---

## 3. SISTEMA DE RESEÑAS (`/reviews`)

### 3.1 Crear Reseña
- **Endpoint**: `POST /reviews/`
- **Descripción**: Crear reseña de turista a operador
- **Body**:
```json
{
  "tourist_id": "507f1f77bcf86cd799439011",
  "operator_id": "507f1f77bcf86cd799439012",
  "service_name": "Senderismo en la Montaña",
  "rating": 5,  // 1-5
  "title": "Excelente experiencia",
  "description": "El guía fue muy profesional y amable. La ruta fue hermosa."
}
```
- **Respuesta (201)**: ReviewResponse

### 3.2 Listar Reseñas
- **Endpoint**: `GET /reviews/`
- **Descripción**: Listar reseñas con filtros opcionales
- **Parámetros Query**:
  - `operator_id` (opcional): ID del operador
  - `service_name` (opcional): Nombre del servicio
- **Ejemplo**: `GET /reviews/?operator_id=507f1f77bcf86cd799439012`
- **Respuesta (200)**: Array de ReviewResponse

### 3.3 Obtener Reseña
- **Endpoint**: `GET /reviews/{review_id}`
- **Descripción**: Obtener detalles de una reseña
- **Respuesta (200)**: ReviewResponse

### 3.4 Obtener Promedio de Calificación
- **Endpoint**: `GET /reviews/operator/{operator_id}/average`
- **Descripción**: Obtener promedio de calificación de un operador
- **Respuesta (200)**:
```json
{
  "operator_id": "507f1f77bcf86cd799439012",
  "average_rating": 4.75,
  "total_reviews": 4
}
```

### 3.5 Actualizar Reseña
- **Endpoint**: `PUT /reviews/{review_id}`
- **Descripción**: Actualizar reseña (solo quien la creó)
- **Body** (todos opcionales):
```json
{
  "rating": 4,
  "title": "Buena experiencia",
  "description": "Actualización de comentario"
}
```
- **Respuesta (200)**: ReviewResponse actualizada

### 3.6 Eliminar Reseña
- **Endpoint**: `DELETE /reviews/{review_id}`
- **Descripción**: Eliminar una reseña
- **Respuesta (204)**: Sin contenido

---

## 4. SISTEMA DE COMENTARIOS (`/comments`)

### 4.1 Crear Comentario
- **Endpoint**: `POST /comments/`
- **Descripción**: Crear comentario de turista a servicio de operador
- **Body**:
```json
{
  "tourist_id": "507f1f77bcf86cd799439011",
  "operator_id": "507f1f77bcf86cd799439012",
  "service_name": "Kayaking en el Río",
  "content": "¿Incluye equipo de seguridad?"
}
```
- **Respuesta (201)**: CommentResponse

### 4.2 Listar Comentarios
- **Endpoint**: `GET /comments/`
- **Descripción**: Listar comentarios con filtros opcionales
- **Parámetros Query**:
  - `operator_id` (opcional): ID del operador
  - `service_name` (opcional): Nombre del servicio
- **Ejemplo**: `GET /comments/?service_name=Kayaking%20en%20el%20Río`
- **Respuesta (200)**: Array de CommentResponse

### 4.3 Obtener Comentario
- **Endpoint**: `GET /comments/{comment_id}`
- **Descripción**: Obtener detalles de un comentario
- **Respuesta (200)**: CommentResponse

### 4.4 Actualizar Comentario
- **Endpoint**: `PUT /comments/{comment_id}`
- **Descripción**: Actualizar comentario (solo quien lo creó)
- **Body**:
```json
{
  "content": "¿Incluye equipo de seguridad y transporte?"
}
```
- **Respuesta (200)**: CommentResponse actualizado

### 4.5 Eliminar Comentario
- **Endpoint**: `DELETE /comments/{comment_id}`
- **Descripción**: Eliminar un comentario
- **Respuesta (204)**: Sin contenido

---

## 5. SISTEMA DE MENSAJES DIRECTOS (`/messages`)

### 5.1 Enviar Mensaje
- **Endpoint**: `POST /messages/`
- **Descripción**: Enviar mensaje de turista a operador
- **Body**:
```json
{
  "sender_id": "507f1f77bcf86cd799439011",
  "receiver_id": "507f1f77bcf86cd799439012",
  "content": "¿Disponible para el 25 de junio?"
}
```
- **Respuesta (201)**: MessageResponse

### 5.2 Obtener Conversación
- **Endpoint**: `GET /messages/conversation/{user_id}/{other_user_id}`
- **Descripción**: Obtener todos los mensajes entre dos usuarios
- **Parámetros Path**:
  - `user_id`: ID del primer usuario
  - `other_user_id`: ID del segundo usuario
- **Respuesta (200)**: Array de MessageResponse

### 5.3 Obtener Bandeja de Entrada
- **Endpoint**: `GET /messages/inbox/{user_id}`
- **Descripción**: Obtener todos los mensajes recibidos por un usuario
- **Respuesta (200)**: Array de MessageResponse

### 5.4 Obtener Mensajes Enviados
- **Endpoint**: `GET /messages/sent/{user_id}`
- **Descripción**: Obtener todos los mensajes enviados por un usuario
- **Respuesta (200)**: Array de MessageResponse

### 5.5 Obtener Mensaje
- **Endpoint**: `GET /messages/{message_id}`
- **Descripción**: Obtener detalles de un mensaje específico
- **Respuesta (200)**: MessageResponse

### 5.6 Actualizar Mensaje
- **Endpoint**: `PUT /messages/{message_id}`
- **Descripción**: Actualizar mensaje (marcar como leído, etc.)
- **Body** (todos opcionales):
```json
{
  "content": "Nuevo contenido",
  "read": true
}
```
- **Respuesta (200)**: MessageResponse actualizado

### 5.7 Marcar como Leído
- **Endpoint**: `PUT /messages/{message_id}/mark-as-read`
- **Descripción**: Marcar un mensaje como leído
- **Respuesta (200)**: MessageResponse actualizado

### 5.8 Eliminar Mensaje
- **Endpoint**: `DELETE /messages/{message_id}`
- **Descripción**: Eliminar un mensaje
- **Respuesta (204)**: Sin contenido

---

## Modelos de Datos

### UserResponse
```json
{
  "id": "string",
  "email": "string",
  "full_name": "string",
  "phone": "string",
  "role": "admin|operator|tourist",
  "status": "active|pending|rejected|blocked",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### ReservationResponse
```json
{
  "id": "string",
  "tourist_id": "string",
  "operator_id": "string",
  "service_name": "string",
  "check_in": "datetime",
  "check_out": "datetime",
  "number_of_people": "integer",
  "total_price": "float",
  "status": "pending|confirmed|cancelled|completed",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### ReviewResponse
```json
{
  "id": "string",
  "tourist_id": "string",
  "operator_id": "string",
  "service_name": "string",
  "rating": "integer (1-5)",
  "title": "string",
  "description": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### CommentResponse
```json
{
  "id": "string",
  "tourist_id": "string",
  "operator_id": "string",
  "service_name": "string",
  "content": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### MessageResponse
```json
{
  "id": "string",
  "sender_id": "string",
  "receiver_id": "string",
  "content": "string",
  "read": "boolean",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

---

## Códigos de Estado HTTP

- **200**: OK - Operación exitosa
- **201**: Created - Recurso creado exitosamente
- **204**: No Content - Operación exitosa (sin contenido en respuesta)
- **400**: Bad Request - Datos inválidos o solicitud malformada
- **401**: Unauthorized - Credenciales inválidas
- **404**: Not Found - Recurso no encontrado
- **500**: Internal Server Error - Error del servidor

---

## Cómo Ejecutar

1. **Instalar dependencias**:
```bash
pip install -r requirements.txt
```

2. **Asegurar que MongoDB está corriendo**:
```bash
# En MongoDB Atlas o MongoDB local
# mongodb://localhost:27017
```

3. **Ejecutar la aplicación**:
```bash
cd back-end
python main.py
```

4. **Acceder a la documentación Swagger**:
```
http://localhost:8000/api/docs
```

---

## Notas Importantes

- Las contraseñas se hashean con SHA256
- Los operadores comienzan en estado "pending" y requieren aprobación de admin
- Los turistas se registran directamente como "active"
- Los IDs son ObjectId de MongoDB (strings de 24 caracteres)
- Todos los timestamps están en UTC
- CORS está habilitado para todas las rutas

