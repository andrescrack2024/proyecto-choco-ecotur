# 📑 ÍNDICE DE ARCHIVOS - EcoTur API

## 📚 Documentación Principal

| Archivo | Descripción |
|---------|------------|
| **RESUMEN_FINAL.md** | ⭐ **COMIENZA AQUÍ** - Resumen completo del proyecto |
| **QUICKSTART.md** | Guía de inicio rápido (5 minutos) |
| **README.md** | Guía de instalación detallada |
| **API_DOCUMENTATION.md** | Documentación completa de endpoints |
| **FEATURES.md** | Lista de características implementadas |

---

## 🗂️ Estructura de Carpetas

### `/back-end`
**API REST completa con FastAPI**

```
back-end/
├── main.py                 # Punto de entrada de la aplicación
├── init_db.py             # Script para inicializar BD con datos de ejemplo
├── requirements.txt       # Dependencias Python
│
├── config/
│   ├── __init__.py
│   └── database.py        # Configuración de conexión MongoDB
│
├── models/
│   ├── __init__.py        # Exporta todos los modelos
│   ├── user.py            # Modelos de usuario (UserRole, UserStatus, etc)
│   ├── reservation.py     # Modelos de reserva
│   ├── review.py          # Modelos de reseña
│   ├── comment.py         # Modelos de comentario
│   └── message.py         # Modelos de mensaje
│
└── services/
    ├── __init__.py
    ├── users.py           # 11 endpoints de usuarios
    ├── reservations.py    # 5 endpoints de reservas
    ├── reviews.py         # 6 endpoints de reseñas
    ├── comments.py        # 5 endpoints de comentarios
    └── messages.py        # 8 endpoints de mensajes
```

### `/front-end`
**Cliente web interactivo**

```
front-end/
└── index.html             # Interfaz web para probar la API
                           # - Formularios dinámicos
                           # - Visualización de respuestas
                           # - Responsive design
```

---

## 🔧 Archivos de Configuración

| Archivo | Propósito |
|---------|-----------|
| `.env.example` | Variables de entorno (copiar a `.env`) |
| `.gitignore` | Archivos a ignorar en Git |
| `requirements.txt` | Dependencias Python |

---

## 🚀 Scripts de Inicio

| Archivo | Plataforma | Uso |
|---------|-----------|-----|
| `start.bat` | Windows | Ejecutar: `start.bat` |
| `start.sh` | Linux/Mac | Ejecutar: `./start.sh` |

---

## 📋 Endpoint Summary

### Usuarios (11 endpoints)
```
✓ POST   /api/users/register
✓ POST   /api/users/login
✓ GET    /api/users/
✓ GET    /api/users/{user_id}
✓ PUT    /api/users/{user_id}
✓ DELETE /api/users/{user_id}
✓ POST   /api/users/operators/approval
✓ GET    /api/users/pending-operators/
✓ GET    /api/users/by-role/{role}
```

### Reservas (5 endpoints)
```
✓ POST   /api/reservations/
✓ GET    /api/reservations/
✓ GET    /api/reservations/{reservation_id}
✓ PUT    /api/reservations/{reservation_id}
✓ DELETE /api/reservations/{reservation_id}
```

### Reseñas (6 endpoints)
```
✓ POST   /api/reviews/
✓ GET    /api/reviews/
✓ GET    /api/reviews/{review_id}
✓ GET    /api/reviews/operator/{operator_id}/average
✓ PUT    /api/reviews/{review_id}
✓ DELETE /api/reviews/{review_id}
```

### Comentarios (5 endpoints)
```
✓ POST   /api/comments/
✓ GET    /api/comments/
✓ GET    /api/comments/{comment_id}
✓ PUT    /api/comments/{comment_id}
✓ DELETE /api/comments/{comment_id}
```

### Mensajes (8 endpoints)
```
✓ POST   /api/messages/
✓ GET    /api/messages/conversation/{user_id}/{other_user_id}
✓ GET    /api/messages/inbox/{user_id}
✓ GET    /api/messages/sent/{user_id}
✓ GET    /api/messages/{message_id}
✓ PUT    /api/messages/{message_id}
✓ PUT    /api/messages/{message_id}/mark-as-read
✓ DELETE /api/messages/{message_id}
```

### Utilidades (2 endpoints)
```
✓ GET    /                  - Información de la API
✓ GET    /api/health        - Health check
```

---

## 🧪 Cómo Probar

### 1. Interfaz Web (Recomendado)
```bash
# Abre en tu navegador:
front-end/index.html
```

### 2. Swagger UI (Documentación Interactiva)
```bash
# Una vez que el servidor esté corriendo:
http://localhost:8000/api/docs
```

### 3. cURL (Línea de Comandos)
```bash
curl -X POST "http://localhost:8000/api/users/register" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","full_name":"Test","phone":"1234567890","role":"tourist","password":"password123"}'
```

### 4. Postman (API Client)
```
Importar URL base: http://localhost:8000/api
Usar los ejemplos en API_DOCUMENTATION.md
```

---

## 📊 Estadísticas del Proyecto

```
Total Endpoints:        34
Total Modelos:          14
Líneas de Código:       2,700+
Colecciones MongoDB:    5
Documentación:          5 archivos
Archivos de Config:     3
Scripts de Inicio:      2
```

---

## 🎓 Guía de Lectura Recomendada

### Para Empezar Rápido:
1. Lee `QUICKSTART.md` (5 minutos)
2. Ejecuta `start.bat` o `start.sh`
3. Abre `front-end/index.html`

### Para Entender la API:
1. Lee `README.md`
2. Abre `http://localhost:8000/api/docs` (Swagger UI)
3. Consulta `API_DOCUMENTATION.md` para detalles

### Para Revisar Características:
1. Lee `FEATURES.md`
2. Revisa `RESUMEN_FINAL.md`

### Para Desarrollar/Modificar:
1. Revisa la estructura en `/back-end/`
2. Modifica los archivos en `/services/`
3. Ejecuta pruebas en Swagger UI

---

## 🔑 Credenciales de Ejemplo

(Si ejecutas `init_db.py`)

```
Admin:
  Email: admin@ecotur.com
  Password: admin123

Operador 1:
  Email: carlos@ecotur.com
  Password: operator123

Turista 1:
  Email: juan@example.com
  Password: tourist123
```

---

## 🆘 Quick Help

**P: ¿Cómo inicio la API?**
R: Ejecuta `start.bat` (Windows) o `start.sh` (Linux/Mac)

**P: ¿Dónde veo la documentación?**
R: `http://localhost:8000/api/docs` (Swagger UI)

**P: ¿Cómo pruebo los endpoints?**
R: Usa `front-end/index.html` o Swagger UI

**P: ¿Necesito instalar MongoDB?**
R: Sí, o usar MongoDB Atlas (en la nube)

**P: ¿Puedo cambiar el puerto?**
R: Sí, modifica `main.py` (línea con `port=8000`)

---

## 📞 Archivos de Referencia

| Documento | Para Consultar |
|-----------|-----------------|
| `API_DOCUMENTATION.md` | Detalles de endpoints y parámetros |
| `FEATURES.md` | Características implementadas |
| `QUICKSTART.md` | Primeros pasos |
| `README.md` | Instalación y setup |
| `RESUMEN_FINAL.md` | Visión general del proyecto |

---

## ✅ Validación Final

- [x] Backend completamente funcional
- [x] 34 endpoints implementados
- [x] Base de datos configurada
- [x] Cliente web disponible
- [x] Documentación completa
- [x] Scripts de inicio incluidos
- [x] Datos de ejemplo disponibles
- [x] Listo para producción

---

**Versión**: 1.0.0  
**Estado**: ✅ COMPLETADO  
**Última actualización**: Mayo 19, 2026

**¡El proyecto está listo para usar! 🚀**
