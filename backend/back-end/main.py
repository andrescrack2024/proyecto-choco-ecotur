import asyncio
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from config.database import database
from services.users import router as users_router
from services.reservations import router as reservations_router
from services.reviews import router as reviews_router
from services.comments import router as comments_router
from services.messages import router as messages_router
from services.offerings import router as offerings_router
from fastapi.responses import FileResponse
import os
from typing import Dict, Set

app = FastAPI(title="EcoTur API", version="1.0.0", docs_url="/api/docs", openapi_url="/api/openapi.json")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Conectar a la base de datos
@app.on_event("startup")
async def startup():
    database.connect_db()
    print("Aplicación iniciada - Base de datos conectada")

@app.on_event("shutdown")
async def shutdown():
    database.close_db()
    print("Aplicación terminada - Base de datos desconectada")

# Define available service routers (name -> (router, prefix, tags))
AVAILABLE_SERVICES: Dict[str, tuple] = {
    "users": (users_router, "/api/users", ["users"]),
    "reservations": (reservations_router, "/api/reservations", ["reservations"]),
    "reviews": (reviews_router, "/api/reviews", ["reviews"]),
    "comments": (comments_router, "/api/comments", ["comments"]),
    "messages": (messages_router, "/api/messages", ["messages"]),
    "services": (offerings_router, "/api/services", ["services"])
}

# Track enabled services
enabled_services: Set[str] = set()

def include_service(name: str):
    """Include a router by name if available and not already included."""
    if name not in AVAILABLE_SERVICES:
        raise KeyError(name)
    if name in enabled_services:
        return
    router, prefix, tags = AVAILABLE_SERVICES[name]
    app.include_router(router, prefix=prefix, tags=tags)
    enabled_services.add(name)

def remove_service(name: str):
    """Remove all routes that start with the service prefix."""
    if name not in AVAILABLE_SERVICES:
        raise KeyError(name)
    if name not in enabled_services:
        return
    _, prefix, _ = AVAILABLE_SERVICES[name]
    # filter routes
    app.router.routes = [r for r in app.router.routes if not getattr(r, 'path', '').startswith(prefix)]
    # also update enabled set
    enabled_services.discard(name)

# By default include services listed in env var SERVICES_ENABLED (CSV). If not set, enable all.
env_val = os.environ.get("SERVICES_ENABLED")
if env_val:
    requested = [s.strip() for s in env_val.split(",") if s.strip()]
else:
    requested = list(AVAILABLE_SERVICES.keys())

for svc in requested:
    try:
        include_service(svc)
    except KeyError:
        print(f"Servicio desconocido en SERVICES_ENABLED: {svc}")

@app.get("/")
async def root():
    return {
        "message": "EcoTur API v1.0.0 - Sistema de Microservicios",
        "docs": "/api/docs",
        "version": "1.0.0"
    }
@app.get("/api/index")
async def index():
    # Servir el front-end simple
    base_dir = os.path.dirname(os.path.dirname(__file__))
    index_path = os.path.join(base_dir, 'front-end', 'index.html')
    if not os.path.exists(index_path):
        return {"error": "Index front-end no encontrado"}
    return FileResponse(index_path, media_type='text/html')

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}


# Admin runtime control: listar/habilitar/deshabilitar servicios (routers)
@app.get("/api/admin/services")
async def list_available_services():
    return {
        "available": list(AVAILABLE_SERVICES.keys()),
        "enabled": list(enabled_services)
    }


@app.post("/api/admin/enable/{service_name}")
async def admin_enable_service(service_name: str):
    try:
        include_service(service_name)
    except KeyError:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return {"message": f"Servicio '{service_name}' habilitado", "enabled": list(enabled_services)}


@app.post("/api/admin/disable/{service_name}")
async def admin_disable_service(service_name: str):
    try:
        remove_service(service_name)
    except KeyError:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return {"message": f"Servicio '{service_name}' deshabilitado", "enabled": list(enabled_services)}

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
