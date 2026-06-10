# 🎉 EcoTur: Arquitectura Refactorizada a Microservicios Independientes

## ✅ Cambios Realizados

### 1. Estructura de Microservicios Creada

Se han creado **7 microservicios independientes**, cada uno con su propio puerto:

```
microservices/
├── api-gateway/              (Puerto 8000) - Enrutador central
├── users-service/            (Puerto 8001) - Gestión de usuarios
├── reservations-service/     (Puerto 8002) - Motor de reservas
├── reviews-service/          (Puerto 8003) - Sistema de reseñas
├── comments-service/         (Puerto 8004) - Sistema de comentarios
├── messages-service/         (Puerto 8005) - Sistema de mensajes
└── services-service/         (Puerto 8006) - Gestión de servicios/ofertas
```

### 2. Archivos Creados

#### Microservicios (7 archivos)
- ✅ `microservices/users-service/main.py`
- ✅ `microservices/reservations-service/main.py`
- ✅ `microservices/reviews-service/main.py`
- ✅ `microservices/comments-service/main.py`
- ✅ `microservices/messages-service/main.py`
- ✅ `microservices/services-service/main.py`
- ✅ `microservices/api-gateway/main.py`

#### Scripts de Control
- ✅ `start-services.ps1` - Script PowerShell para Windows
- ✅ `start-services.sh` - Script Bash para Linux/Mac

#### Documentación
- ✅ `MICROSERVICES_ARCHITECTURE.md` - Guía completa de la arquitectura
- ✅ `README.md` - Actualizado con instrucciones de microservicios
- ✅ `.env.example` - Variables de entorno actualizadas

## 🚀 Cómo Usar

### Opción 1: Arrancar TODO (recomendado para empezar)

**Windows:**
```powershell
.\start-services.ps1 all
```

**Linux/Mac:**
```bash
chmod +x start-services.sh
./start-services.sh start all
```

Esto abre 7 nuevas ventanas/terminales:
- 1 API Gateway (8000)
- 6 Microservicios (8001-8006)

### Opción 2: Arrancar servicios específicos

**Windows - solo Users y Services:**
```powershell
.\start-services.ps1 users
.\start-services.ps1 services
.\start-services.ps1 gateway
```

**Linux/Mac - solo Users y Services:**
```bash
./start-services.sh start users
./start-services.sh start services
./start-services.sh start gateway
```

### Opción 3: Arrancar manualmente en diferentes terminales

**Terminal 1 - Users Service:**
```bash
cd microservices/users-service
python main.py
```

**Terminal 2 - API Gateway:**
```bash
cd microservices/api-gateway
python main.py
```

**Terminal 3 - Services:**
```bash
cd microservices/services-service
python main.py
```

## 📊 Arquitectura Visual

```
┌─────────────┐
│   Client    │ (Browser/curl/Postman)
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────┐
│     API Gateway (Port 8000)     │ ← Punto de entrada único
│  - Enrutamiento de solicitudes  │
│  - Proxy a microservicios       │
└────┬────┬────┬────┬────┬────┬──┘
     │    │    │    │    │    │
     ▼    ▼    ▼    ▼    ▼    ▼
   ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐
   │U │ │R │ │Re│ │C │ │M │ │S │  ← Microservicios independientes
   │s │ │e │ │v │ │o │ │e │ │e │
   │e │ │s │ │s │ │m │ │s │ │r │
   │r │ │e │ │  │ │  │ │  │ │v │
   │s │ │r │ │  │ │  │ │  │ │s │
   └──┘ └──┘ └──┘ └──┘ └──┘ └──┘
   8001 8002 8003 8004 8005 8006

   ↓    ↓    ↓    ↓    ↓    ↓
   └────────────┬───────────┘
                ▼
          ┌──────────────┐
          │  MongoDB     │ ← Base de datos compartida
          │  (local)     │
          └──────────────┘
```

## 🔄 Flujo de una Solicitud

1. **Cliente** → `GET http://localhost:8000/api/users/`
2. **API Gateway** → Recibe la solicitud en puerto 8000
3. **Gateway** → Identifica que es `/api/users/` → Users Service
4. **Gateway** → Proxea a `http://localhost:8001/`
5. **Users Service** → Procesa la solicitud
6. **Gateway** → Devuelve la respuesta al cliente

## ⚡ Ventajas de esta Arquitectura

✅ **Independencia Total:** Cada servicio puede iniciarse/detenerse sin afectar otros  
✅ **Escalabilidad:** Puedes correr múltiples instancias en diferentes puertos  
✅ **Resiliencia:** Si un servicio falla, otros continúan funcionando  
✅ **Desarrollo Paralelo:** Múltiples equipos pueden trabajar en servicios diferentes  
✅ **Flexibilidad:** Cada servicio puede usar versiones diferentes de librerías  
✅ **Testing Independiente:** Cada servicio puede testearse de forma aislada  

## 📚 Acceso a la API

### Via API Gateway (recomendado)
```
http://localhost:8000/api/users/
http://localhost:8000/api/reservations/
http://localhost:8000/api/reviews/
http://localhost:8000/api/comments/
http://localhost:8000/api/messages/
http://localhost:8000/api/services/
```

### Directamente a cada servicio (si es necesario)
```
http://localhost:8001/           (Users)
http://localhost:8002/           (Reservations)
http://localhost:8003/           (Reviews)
http://localhost:8004/           (Comments)
http://localhost:8005/           (Messages)
http://localhost:8006/           (Services)
```

### Documentación Swagger
```
http://localhost:8000/docs       (Gateway - combina todos)
http://localhost:8001/docs       (Users Service)
http://localhost:8002/docs       (Reservations Service)
... y así para los demás
```

## 🔧 Variables de Entorno

Puedes personalizar los puertos usando variables de entorno:

```bash
# Ejemplo: cambiar puertos
export USERS_PORT=9001
export GATEWAY_PORT=9000
python microservices/users-service/main.py
```

**Windows:**
```powershell
$env:USERS_PORT = "9001"
python microservices\users-service\main.py
```

## 🛑 Cómo Detener Servicios

**Linux/Mac:**
```bash
./start-services.sh stop all     # Detener todos
./start-services.sh stop users   # Detener solo un servicio
./start-services.sh status       # Ver estado
```

**Windows:** 
- Opción 1: Cierra manualmente las ventanas PowerShell
- Opción 2: Usa `Ctrl+C` en cada terminal

## 📝 Código Compartido

Los 7 microservicios usan código compartido del directorio `back-end/`:

```
back-end/
├── config/database.py           (Conexión MongoDB)
├── models/                       (Pydantic models)
│   ├── user.py
│   ├── reservation.py
│   ├── review.py
│   ├── comment.py
│   ├── message.py
│   └── service.py
└── services/                     (Routers/Lógica de negocio)
    ├── users.py
    ├── reservations.py
    ├── reviews.py
    ├── comments.py
    ├── messages.py
    └── offerings.py
```

Cada microservicio simplemente:
1. Importa el código compartido desde `back-end/`
2. Incluye el router correspondiente
3. Escucha en su propio puerto

## 🚨 Solución de Problemas

### El Gateway no conecta con los microservicios
```bash
# Verifica que MongoDB está corriendo
mongod

# Verifica que los servicios están iniciados
curl http://localhost:8001/         # Users Service
curl http://localhost:8002/         # Reservations Service
```

### Puerto ya en uso
```bash
# Cambiar el puerto del servicio
export USERS_PORT=9001
cd microservices/users-service
python main.py
```

### MongoDB no conecta
```bash
# Instala MongoDB: https://www.mongodb.com/try/download/community
# Luego inicia el servicio
mongod
```

---

## 📖 Documentación Completa

Para más detalles, lee: **[`MICROSERVICES_ARCHITECTURE.md`](./MICROSERVICES_ARCHITECTURE.md)**

## ✨ Resumen

**Antes:** 1 proceso monolítico que escuchaba en un puerto  
**Ahora:** 7 microservicios independientes + 1 API Gateway = Sistema verdaderamente distribuido

Cada servicio es **100% independiente**. Puedes:
- ✅ Iniciar solo los que necesitas
- ✅ Parar los que no uses
- ✅ Escalar horizontalmente (múltiples instancias)
- ✅ Desarrollar/debuggear cada uno por separado
- ✅ Reemplazar un servicio sin afectar otros

---

**Última actualización:** 20/05/2026  
**Versión:** 1.0.0 - Microservicios Independientes
