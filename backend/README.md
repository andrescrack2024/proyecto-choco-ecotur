 ur - Sistema de Microservicios para Ecoturismo

## 🎯 ¡NUEVO! Arquitectura de Verdaderos Microservicios

**EcoTur ahora está estructurado como microservicios independientes**, donde cada servicio:
- Tiene su propio proceso y puerto
- Puede ser iniciado/detenido independientemente  
- Se comunica a través de un API Gateway

📖 **Lee la guía completa:** [`MICROSERVICES_ARCHITECTURE.md`](./MICROSERVICES_ARCHITECTURE.md)

**Arrancar todos los servicios** (opción rápida):
```powershell
# Windows
.\start-services.ps1 all
```
```bash
# Linux/Mac
./start-services.sh start all
```

## 📋 Descripción General

EcoTur es una API completa de microservicios para gestionar plataformas de ecoturismo. El sistema incluye:

- **Gestión de Usuarios**: Administración de turistas, operadores y administradores
- **Motor de Reservas**: Sistema completo de reservaciones
- **Sistema de Reseñas**: Calificaciones de operadores por turistas
- **Sistema de Comentarios**: Comentarios de turistas en servicios
- **Sistema de Mensajes**: Comunicación directa turista-operador

## 🛠️ Tecnologías Utilizadas

- **Backend**: Python 3.12 + FastAPI
- **Base de Datos**: MongoDB
- **Servidor**: Uvicorn
- **Frontend**: HTML5 + JavaScript vanilla (cliente web)

## 📁 Estructura del Proyecto

### Estructura Actual (Microservicios Independientes)

```
ms-ecotur/
├── microservices/                 # ← NUEVA: Microservicios independientes
│   ├── api-gateway/               # Enrutador central (puerto 8000)
│   ├── users-service/             # Servicio de Usuarios (puerto 8001)
│   ├── reservations-service/      # Servicio de Reservaciones (puerto 8002)
│   ├── reviews-service/           # Servicio de Reseñas (puerto 8003)
│   ├── comments-service/          # Servicio de Comentarios (puerto 8004)
│   ├── messages-service/          # Servicio de Mensajes (puerto 8005)
│   └── services-service/          # Servicio de Servicios/Ofertas (puerto 8006)
│
├── back-end/                      # Código compartido
│   ├── config/
│   │   ├── __init__.py
│   │   └── database.py            # Configuración de MongoDB
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── reservation.py
│   │   ├── review.py
│   │   ├── comment.py
│   │   ├── message.py
│   │   └── service.py
│   └── services/
│       ├── __init__.py
│       ├── users.py
│       ├── reservations.py
│       ├── reviews.py
│       ├── comments.py
│       ├── messages.py
│       └── offerings.py
├── front-end/
│   └── index.html                 # Cliente web
├── start-services.ps1             # Script para arrancar servicios (Windows)
├── start-services.sh              # Script para arrancar servicios (Linux/Mac)
├── MICROSERVICES_ARCHITECTURE.md  # ← NUEVA: Guía de arquitectura
├── API_DOCUMENTATION.md           # Documentación de endpoints
└── README.md                      # Este archivo
```

## 🚀 Instalación y Ejecución

### Requisitos Previos

- Python 3.12 instalado
- MongoDB corriendo localmente en `mongodb://localhost:27017`
- pip (gestor de paquetes de Python)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd ms-ecotur/back-end
   ```

2. **Crear entorno virtual (opcional pero recomendado)**
   ```bash
   python -m venv venv
   
   # En Windows
   venv\Scripts\activate
   
   # En Linux/Mac
   source venv/bin/activate
   ```

3. **Instalar dependencias**
   ```bash
   pip install -r requirements.txt
   ```

4. **Asegurar que MongoDB esté corriendo**
   ```bash
   # Si tienes MongoDB instalado localmente
   mongod
   
   # O usar MongoDB Atlas (servicio en la nube)
   # Cambiar la URL en config/database.py
   ```

5. **Ejecutar la aplicación**
   ```bash
   python main.py
   ```

   La aplicación estará disponible en:
   - **API**: http://localhost:8000/api
   - **Swagger UI**: http://localhost:8000/api/docs
   - **ReDoc**: http://localhost:8000/api/redoc

### Ejecutar el Frontend

Simplemente abre el archivo `front-end/index.html` en tu navegador web, o sírvelo con un servidor local:

```bash
# Con Python
python -m http.server 8080

# Con Node.js (si tienes http-server instalado)
http-server front-end
```

Luego accede a `http://localhost:8080`

## 📚 Documentación de la API

### Documentación Completa

Ver el archivo `API_DOCUMENTATION.md` para:
- Todos los endpoints disponibles
- Parámetros de cada endpoint
- Ejemplos de requests y responses
- Códigos de estado HTTP
- Modelos de datos

### Acceso Rápido a Documentación

- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

## 🔑 Estructura de Datos

### Usuarios
- **Roles**: admin, operator, tourist
- **Estados**: active, pending, rejected, blocked
- Los operadores comienzan en estado "pending" y requieren aprobación de admin

### Reservas
- **Estados**: pending, confirmed, cancelled, completed

### Reseñas
- **Calificación**: 1-5 estrellas
- Un turista puede dejar una sola reseña por servicio de cada operador

### Mensajes
- Comunicación directa entre turistas y operadores
- Estado "read" para marcar como leído

## 🧪 Pruebas de la API

### Con la Interfaz Web

1. Abre `front-end/index.html` en el navegador
2. Usa el formulario interactivo para probar todos los endpoints
3. Las respuestas se mostrarán en tiempo real

### Con cURL

Ejemplo de registro de usuario:
```bash
curl -X POST "http://localhost:8000/api/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "full_name": "Juan Pérez",
    "phone": "1234567890",
    "role": "tourist",
    "password": "securepassword123"
  }'
```

### Con Postman

Importa la URL base: `http://localhost:8000/api`

Ejemplo para crear reserva:
- **Método**: POST
- **URL**: http://localhost:8000/api/reservations/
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

## 🔐 Características de Seguridad

- **Hashing de Contraseñas**: SHA256
- **CORS Habilitado**: Permite acceso desde cualquier origen
- **Validación de Datos**: Con Pydantic

## 📊 Flujos de Negocio Implementados

### 1. Registro de Usuarios
```
Usuario → Registrar (tourist/operator/admin)
- Turistas: estado "active" inmediatamente
- Operadores: estado "pending" (requiere aprobación admin)
```

### 2. Aprobación de Operadores
```
Admin → Aprobar/Rechazar operador pendiente
- Aprobado → estado "active"
- Rechazado → estado "rejected" + motivo
```

### 3. Sistema de Reservas
```
Turista → Crear reserva con operador
Operador → Confirmar, actualizar o cancelar
Turista → Ver historial de reservas
```

### 4. Sistema de Reseñas
```
Turista → Dejar reseña de operador/servicio (1-5 estrellas)
Operador → Ver promedio de calificaciones
Admin → Ver todas las reseñas
```

### 5. Sistema de Comentarios
```
Turista → Comentar en servicio de operador
Operador → Consultar comentarios de sus servicios
Admin → Ver todos los comentarios
```

### 6. Sistema de Mensajes
```
Turista → Enviar mensaje a operador
Operador → Recibir y responder mensajes
Ambos → Ver conversaciones y marcar como leído
```

## 🐛 Troubleshooting

### Error: "No hay conexión a MongoDB"
- Verificar que MongoDB esté corriendo: `mongo` o revisar logs
- Verificar la URL de conexión en `config/database.py`
- Si usas MongoDB Atlas, asegurar que la IP está whitelisted

### Error: "Puerto 8000 ya está en uso"
```bash
# Ejecutar en otro puerto
python main.py --port 8001
# O matar el proceso existente (Windows)
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Error: "Módulo no encontrado"
```bash
# Reinstalar dependencias
pip install -r requirements.txt --upgrade
```

## 📝 Notas Importantes

- Todos los IDs son ObjectId de MongoDB (strings de 24 caracteres hexadecimales)
- Los timestamps están en UTC
- Las contraseñas se hashean con SHA256 (en producción usar bcrypt)
- CORS está habilitado para facilitar desarrollo
- La documentación de endpoints está actualizada en `API_DOCUMENTATION.md`

## 🚀 Mejoras Futuras

- [ ] Autenticación JWT
- [ ] Roles y permisos avanzados
- [ ] Paginación en listados
- [ ] Búsqueda y filtrado avanzado
- [ ] Carga de imágenes/videos
- [ ] Sistema de pagos integrado
- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] Tests automatizados
- [ ] Docker para deployments
- [ ] CI/CD con GitHub Actions

## 📄 Licencia

Este proyecto es de código abierto y disponible bajo licencia MIT.

## 👥 Contacto

Para reportar issues o sugerencias, crear un issue en el repositorio.

---

**Última actualización**: Mayo 19, 2026
**Versión**: 1.0.0
**Estado**: Producción
