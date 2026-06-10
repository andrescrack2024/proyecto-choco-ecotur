# ⚡ QUICKSTART - EcoTur Microservicios

## 🎯 Objetivo
Arrancar todos los microservicios de EcoTur y acceder a la API en 2 minutos.

## ✅ Requisitos Previos

1. **Python 3.12+** instalado
   ```bash
   python --version
   ```

2. **MongoDB** corriendo localmente
   ```bash
   mongod
   ```

3. **Dependencias Python** instaladas
   ```bash
   pip install -r back-end/requirements.txt
   ```

## 🚀 Arrancar TODO en 1 Comando

### Opción A: Windows (PowerShell)

```powershell
.\start-services.ps1 all
```

✅ Se abrirán 7 nuevas ventanas con:
- API Gateway (8000)
- Users Service (8001)
- Reservations Service (8002)
- Reviews Service (8003)
- Comments Service (8004)
- Messages Service (8005)
- Services (Offerings) Service (8006)

### Opción B: Linux/Mac (Bash)

```bash
chmod +x start-services.sh
./start-services.sh start all
```

✅ Se arrancarán los 7 microservicios en background

## 📚 Acceder a la API

Una vez que todos los servicios están corriendo:

### 1. Documentación Interactiva (Swagger)
```
http://localhost:8000/docs
```
Aquí puedes probar todos los endpoints interactivamente.

### 2. Frontend Rápido (Cliente Web)
```
http://localhost:8000/api/index
```
UI simple en HTML/JS para probar la API.

### 3. Health Check
```bash
python check-health.py
```
Verifica el estado de todos los servicios.

## 🧪 Probar la API Rápidamente

### Crear un usuario
```bash
curl -X POST http://localhost:8000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "full_name": "Test User",
    "phone": "1234567890",
    "role": "tourist",
    "password": "test123"
  }'
```

### Listar usuarios
```bash
curl http://localhost:8000/api/users/
```

### Crear un servicio (operador)
```bash
curl -X POST http://localhost:8000/api/services/ \
  -H "Content-Type: application/json" \
  -d '{
    "operator_id": "<OPERATOR_ID>",
    "name": "Tour en Montaña",
    "description": "Tour de 6 horas",
    "price": 50.0,
    "location": "Sierra Verde",
    "available": true
  }'
```

## 🔧 Arrancar Servicios Individuales

Si solo necesitas ciertos servicios:

### Windows
```powershell
.\start-services.ps1 users       # Solo Users Service
.\start-services.ps1 services    # Solo Services Service
.\start-services.ps1 gateway     # Solo API Gateway
```

### Linux/Mac
```bash
./start-services.sh start users
./start-services.sh start services
./start-services.sh start gateway
```

## 📊 Verificar Estado

### Linux/Mac
```bash
./start-services.sh status
```

### Python (cualquier OS)
```bash
python check-health.py
```

## 🛑 Detener Servicios

### Linux/Mac
```bash
./start-services.sh stop all      # Detener todos
./start-services.sh stop users    # Detener un servicio
```

### Windows
Cierra las ventanas PowerShell manualmente o presiona `Ctrl+C` en cada terminal.

## 📖 Documentación Completa

Para entender la arquitectura en detalle:
- **MICROSERVICES_ARCHITECTURE.md** - Arquitectura detallada
- **MICROSERVICES_SUMMARY.md** - Resumen visual
- **API_DOCUMENTATION.md** - Referencia de endpoints

## 🔄 Inicializar Base de Datos

Si es la primera vez o quieres resetear los datos:

```bash
cd back-end
python init_db.py
```

Esto creará:
- Base de datos `ecotur_db`
- Datos de ejemplo (usuarios, reservas, etc.)
- Índices necesarios

## 💡 Tips

- **Para desarrollo:** Arranca solo los servicios que necesitas
- **Para testing:** Arranca todos para asegurar compatibilidad
- **Para debugging:** Arranca servicios individuales en diferentes terminales
- **Logs:** Revisa la salida de cada terminal para ver los logs

## ⚠️ Problemas Comunes

### "Address already in use"
```bash
# Los puertos están ocupados
# Opción 1: Libera los puertos
lsof -i :8000  # Ver qué proceso está usando puerto 8000
kill -9 <PID>

# Opción 2: Usa puertos diferentes
export GATEWAY_PORT=9000
python microservices/api-gateway/main.py
```

### "MongoDB connection failed"
```bash
# MongoDB no está corriendo
# Solución: Inicia MongoDB
mongod
```

### "ModuleNotFoundError"
```bash
# Las dependencias no están instaladas
pip install -r back-end/requirements.txt
```

## 🎉 ¡Listo!

Si todo funcionó correctamente, deberías ver:

```
✓ API Gateway iniciado en puerto 8000
✓ Users Service iniciado en puerto 8001
✓ Reservations Service iniciado en puerto 8002
... (y más servicios)
```

📚 Accede a: **http://localhost:8000/docs**

---

**Necesitas más ayuda?**
- Lee: `MICROSERVICES_ARCHITECTURE.md`
- Verifica logs de cada servicio
- Usa `python check-health.py` para diagnosticar

¡Happy coding! 🚀
