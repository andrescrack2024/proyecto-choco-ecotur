# 🚀 Guía de Inicio Rápido - EcoTur API

## 5 Minutos para Empezar

### ⚡ Inicio Rápido (Windows)

1. **Asegurar que MongoDB esté corriendo**
   ```bash
   mongod
   ```

2. **Ejecutar el script de inicio**
   ```bash
   start.bat
   ```

3. **Seguir las instrucciones en pantalla**
   - El script creará el entorno virtual automáticamente
   - Instalará las dependencias
   - Preguntará si deseas inicializar la BD con datos de ejemplo

4. **Acceder a la API**
   - API: http://localhost:8000/api
   - Documentación Swagger: http://localhost:8000/api/docs

---

### ⚡ Inicio Rápido (Linux/Mac)

```bash
# Hacer ejecutable el script
chmod +x start.sh

# Ejecutar
./start.sh
```

---

### 🔧 Inicio Manual

```bash
# 1. Navegar a back-end
cd back-end

# 2. Crear entorno virtual
python -m venv venv

# 3. Activar (Windows)
venv\Scripts\activate
# O (Linux/Mac)
source venv/bin/activate

# 4. Instalar dependencias
pip install -r requirements.txt

# 5. Inicializar BD (opcional)
python init_db.py

# 6. Ejecutar servidor
python main.py
```

---

## 🧪 Primeras Pruebas

### Opción 1: Interfaz Web (Recomendado)

1. Abre `front-end/index.html` en tu navegador
2. Usa los formularios para probar los endpoints
3. Las respuestas aparecen en tiempo real

### Opción 2: Swagger UI

1. Accede a http://localhost:8000/api/docs
2. Haz clic en "Try it out" en cualquier endpoint
3. Rellena los parámetros y ejecuta

### Opción 3: cURL

```bash
# Registrar usuario
curl -X POST "http://localhost:8000/api/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "full_name": "Test User",
    "phone": "1234567890",
    "role": "tourist",
    "password": "password123"
  }'
```

---

## 👤 Usuarios de Ejemplo (si inicializaste la BD)

```
Admin:
  Email: admin@ecotur.com
  Contraseña: admin123
  
Operador 1 (Activo):
  Email: carlos@ecotur.com
  Contraseña: operator123
  
Operador 2 (Pendiente):
  Email: maria@ecotur.com
  Contraseña: operator123
  
Turista 1:
  Email: juan@example.com
  Contraseña: tourist123
  
Turista 2:
  Email: sofia@example.com
  Contraseña: tourist123
```

---

## 📝 Casos de Uso Comunes

### 1. Registrar un Nuevo Usuario

**En Swagger UI:**
```
POST /users/register
Body:
{
  "email": "nuevo@example.com",
  "full_name": "Nombre Completo",
  "phone": "3001234567",
  "role": "tourist",
  "password": "MiContraseña123"
}
```

### 2. Login

**En Swagger UI:**
```
POST /users/login?email=nuevo@example.com&password=MiContraseña123
```

### 3. Crear una Reserva

```json
POST /reservations/
{
  "tourist_id": "507f1f77bcf86cd799439011",
  "operator_id": "507f1f77bcf86cd799439012",
  "service_name": "Tour Montaña",
  "service_description": "Tour de senderismo",
  "check_in": "2026-06-01T08:00:00",
  "check_out": "2026-06-01T14:00:00",
  "number_of_people": 4,
  "total_price": 200.50,
  "special_requests": "Alérgico a frutos secos"
}
```

### 4. Dejar una Reseña

```json
POST /reviews/
{
  "tourist_id": "507f1f77bcf86cd799439011",
  "operator_id": "507f1f77bcf86cd799439012",
  "service_name": "Tour Montaña",
  "rating": 5,
  "title": "Experiencia Excelente",
  "description": "Muy buena experiencia con el operador"
}
```

### 5. Enviar un Mensaje

```json
POST /messages/
{
  "sender_id": "507f1f77bcf86cd799439011",
  "receiver_id": "507f1f77bcf86cd799439012",
  "content": "¿Disponible para el 25 de junio?"
}
```

---

## 🆘 Solucionar Problemas

### MongoDB no está conectado

```
Error: Cannot connect to MongoDB
```

**Solución:**
```bash
# Instalar MongoDB si no lo tienes
# Windows: Descargar desde mongodb.com

# O usar MongoDB Atlas (en la nube)
# Cambiar MONGODB_URL en config/database.py

# Asegurar que mongod está corriendo
mongod
```

### Puerto 8000 ya está en uso

```bash
# Ver qué proceso usa el puerto
netstat -ano | findstr :8000

# Matar el proceso (reemplazar PID)
taskkill /PID <PID> /F

# O ejecutar en otro puerto
# Modificar puerto en main.py
```

### Módulo no encontrado

```
ModuleNotFoundError: No module named 'fastapi'
```

**Solución:**
```bash
# Reinstalar dependencias
pip install -r requirements.txt --upgrade

# O actualizar pip
python -m pip install --upgrade pip
```

---

## 📚 Documentación Completa

- **API_DOCUMENTATION.md** - Documentación completa de endpoints
- **README.md** - Guía de instalación detallada
- **FEATURES.md** - Lista de características implementadas
- **Swagger UI** - http://localhost:8000/api/docs

---

## 🎯 Próximos Pasos

1. ✅ Ejecutar la aplicación
2. ✅ Probar los endpoints en Swagger UI
3. ✅ Usar el cliente web (front-end/index.html)
4. ✅ Revisar la documentación de endpoints
5. ✅ Crear tus propios datos de prueba

---

## 💡 Tips

- **Documentación Automática**: Swagger UI está siempre disponible en `/api/docs`
- **Cliente Web**: Usa `front-end/index.html` para pruebas interactivas
- **Datos de Ejemplo**: Corre `init_db.py` para cargar datos de prueba
- **Logs**: Revisa la consola para mensajes de error detallados
- **IDs**: Los IDs de MongoDB son strings de 24 caracteres hexadecimales

---

**¿Necesitas más ayuda?** Revisa el archivo `API_DOCUMENTATION.md` para información detallada.
