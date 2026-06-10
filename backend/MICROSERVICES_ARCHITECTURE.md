# Microservicios de EcoTur - Arquitectura y Guía

## 📐 Arquitectura de Microservicios

El sistema ahora está estructurado como **verdaderos microservicios independientes**, donde cada servicio:
- Tiene su propio proceso Python/Uvicorn
- Escucha en su propio puerto
- Puede ser iniciado/detenido independientemente
- Se comunica con otros servicios a través del API Gateway

### Puertos de los Microservicios

| Servicio | Puerto | URL |
|----------|--------|-----|
| **API Gateway** | 8000 | `http://localhost:8000` |
| **Users Service** | 8001 | `http://localhost:8001` |
| **Reservations Service** | 8002 | `http://localhost:8002` |
| **Reviews Service** | 8003 | `http://localhost:8003` |
| **Comments Service** | 8004 | `http://localhost:8004` |
| **Messages Service** | 8005 | `http://localhost:8005` |
| **Services (Offerings) Service** | 8006 | `http://localhost:8006` |

### Estructura de Carpetas

```
ms-ecotur/
├── back-end/                      # Código compartido (modelos, config, routers)
│   ├── config/
│   │   ├── __init__.py
│   │   └── database.py           # Configuración MongoDB (compartida)
│   ├── models/                   # Modelos Pydantic (compartidos)
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── reservation.py
│   │   ├── review.py
│   │   ├── comment.py
│   │   ├── message.py
│   │   └── service.py
│   └── services/                 # Routers (lógica de negocio)
│       ├── users.py
│       ├── reservations.py
│       ├── reviews.py
│       ├── comments.py
│       ├── messages.py
│       └── offerings.py
│
├── microservices/                 # Microservicios independientes
│   ├── api-gateway/              # API Gateway (enrutador central)
│   │   └── main.py
│   ├── users-service/            # Servicio de Usuarios (puerto 8001)
│   │   └── main.py
│   ├── reservations-service/     # Servicio de Reservaciones (puerto 8002)
│   │   └── main.py
│   ├── reviews-service/          # Servicio de Reseñas (puerto 8003)
│   │   └── main.py
│   ├── comments-service/         # Servicio de Comentarios (puerto 8004)
│   │   └── main.py
│   ├── messages-service/         # Servicio de Mensajes (puerto 8005)
│   │   └── main.py
│   └── services-service/         # Servicio de Servicios/Ofertas (puerto 8006)
│       └── main.py
│
├── start-services.ps1             # Script para Windows (PowerShell)
├── start-services.sh              # Script para Linux/Mac (Bash)
├── requirements.txt               # Dependencias compartidas
└── init_db.py                    # Script de inicialización
```

## 🚀 Cómo Arrancar los Microservicios

### Opción 1: Arrancar TODOS los servicios (recomendado para empezar)

**Windows (PowerShell):**
```powershell
.\start-services.ps1 all
```

**Linux/Mac (Bash):**
```bash
chmod +x start-services.sh
./start-services.sh start all
```

### Opción 2: Arrancar servicios individuales

**Windows - Arrancar solo Users y Services:**
```powershell
.\start-services.ps1 users
.\start-services.ps1 services
.\start-services.ps1 gateway
```

**Linux/Mac - Arrancar solo Users y Services:**
```bash
./start-services.sh start users
./start-services.sh start services
./start-services.sh start gateway
```

### Opción 3: Arrancar manualmente desde PowerShell

```powershell
# Terminal 1 - Users Service
cd microservices\users-service
python main.py

# Terminal 2 - Reservations Service
cd microservices\reservations-service
python main.py

# Terminal 3 - API Gateway
cd microservices\api-gateway
python main.py
```

### Opción 4: Variables de entorno personalizadas

Si quieres cambiar los puertos por defecto:

**Windows:**
```powershell
$env:USERS_PORT = "9001"
$env:RESERVATIONS_PORT = "9002"
$env:REVIEWS_PORT = "9003"
$env:COMMENTS_PORT = "9004"
$env:MESSAGES_PORT = "9005"
$env:SERVICES_PORT = "9006"
$env:GATEWAY_PORT = "9000"

.\start-services.ps1 all
```

**Linux/Mac:**
```bash
export USERS_PORT=9001
export RESERVATIONS_PORT=9002
export REVIEWS_PORT=9003
export COMMENTS_PORT=9004
export MESSAGES_PORT=9005
export SERVICES_PORT=9006
export GATEWAY_PORT=9000

./start-services.sh start all
```

## 🛑 Cómo Detener los Microservicios

**Linux/Mac:**
```bash
./start-services.sh stop all     # Detener todos
./start-services.sh stop users   # Detener solo Users Service
./start-services.sh status       # Ver estado de todos
```

**Windows:** Cierra manualmente las ventanas PowerShell de cada servicio, o usa `Ctrl+C` en cada terminal.

## 📚 Acceso a los Servicios

### Via API Gateway (recomendado)

El API Gateway actúa como enrutador central. Las rutas se remapean automáticamente:

**Usuarios:**
```
GET    http://localhost:8000/api/users/
POST   http://localhost:8000/api/users/register
GET    http://localhost:8000/api/users/{user_id}
```

**Reservaciones:**
```
GET    http://localhost:8000/api/reservations/
POST   http://localhost:8000/api/reservations/
GET    http://localhost:8000/api/reservations/{reservation_id}
```

Y así para los demás servicios. Todas las rutas bajo `/api/` se proxean automáticamente al servicio correspondiente.

### Directamente a cada Microservicio (si es necesario)

Si un servicio está caído, puedes acceder directamente a otro sin pasar por el gateway:

```
# Users Service directo (sin /api)
GET    http://localhost:8001/register
GET    http://localhost:8001/{user_id}

# Services Service directo
GET    http://localhost:8006/
POST   http://localhost:8006/
GET    http://localhost:8006/{service_id}
```

## 📖 Documentación

- **API Gateway Swagger:** `http://localhost:8000/docs`
- **Users Service Swagger:** `http://localhost:8001/docs`
- **Reservations Service Swagger:** `http://localhost:8002/docs`
- **Reviews Service Swagger:** `http://localhost:8003/docs`
- **Comments Service Swagger:** `http://localhost:8004/docs`
- **Messages Service Swagger:** `http://localhost:8005/docs`
- **Services Service Swagger:** `http://localhost:8006/docs`

## 🔧 Flujo de Operación

1. **Cliente HTTP** → envía solicitud
2. **API Gateway (8000)** → recibe la solicitud
3. **Gateway** → identifica el servicio (ej: `/api/users/...` → Users Service)
4. **Gateway** → proxea la solicitud al microservicio (ej: puerto 8001)
5. **Microservicio** → procesa y devuelve respuesta
6. **Gateway** → reenvía respuesta al cliente

## 🔄 Ventajas de esta Arquitectura

✅ **Independencia:** Cada servicio puede iniciarse/detenerse sin afectar otros  
✅ **Escalabilidad:** Puedes correr múltiples instancias de un servicio en diferentes puertos  
✅ **Resiliencia:** Si un servicio cae, otros siguen funcionando  
✅ **Desarrollo:** Múltiples equipos pueden desarrollar servicios en paralelo  
✅ **Flexibilidad:** Puedes usar diferentes tecnologías/versiones de Python por servicio  

## 🚨 Solución de Problemas

### El Gateway no puede conectar a los Microservicios

**Problema:** `Error conectando a users en puerto 8001`

**Solución:**
1. Verifica que MongoDB está corriendo: `mongodb://localhost:27017`
2. Verifica que los microservicios están iniciados
3. Revisa los logs en las terminales de los servicios
4. Intenta acceder directamente: `curl http://localhost:8001`

### Puerto ya en uso

**Problema:** `Address already in use`

**Solución:**
```powershell
# Cambiar el puerto del servicio
$env:USERS_PORT = "9001"
python microservices\users-service\main.py
```

### MongoDB no conecta

**Problema:** `Error al conectar MongoDB`

**Solución:**
1. Instala MongoDB: https://www.mongodb.com/try/download/community
2. Inicia MongoDB:
   - **Windows:** `mongod.exe`
   - **Linux/Mac:** `mongod`
3. Verifica que está en `mongodb://localhost:27017`

## 📝 Variables de Entorno Disponibles

```bash
# Puertos personalizados
SERVICE_PORT=8001            # Usado por cada microservicio
GATEWAY_PORT=8000            # Puerto del API Gateway
USERS_PORT=8001              # Puerto específico de Users Service
RESERVATIONS_PORT=8002       # Puerto específico de Reservations Service
# ... y así para los demás

# MongoDB
MONGODB_URL=mongodb://localhost:27017  # (por defecto)
```

## 🔐 Seguridad (Roadmap)

- [ ] Autenticación JWT entre servicios
- [ ] Rate limiting en el Gateway
- [ ] Validación de API keys
- [ ] Logs centralizados
- [ ] Health checks automáticos

---

**Última actualización:** 20/05/2026  
**Versión:** 1.0.0 - Microservicios Independientes
