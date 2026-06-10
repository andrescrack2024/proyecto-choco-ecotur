"""
API Gateway - Enrutador central que coordina las llamadas a los microservicios
Puerto: 8000 (por defecto)

El gateway dirige las llamadas a:
- /users → puerto 8001 (Users Service)
- /reservations → puerto 8002 (Reservations Service)
- /reviews → puerto 8003 (Reviews Service)
- /comments → puerto 8004 (Comments Service)
- /messages → puerto 8005 (Messages Service)
- /services → puerto 8006 (Services Service)
"""

import os
import httpx
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse

GATEWAY_PORT = int(os.environ.get("GATEWAY_PORT", "8000"))

# Configuración de microservicios: ruta → puerto
MICROSERVICES = {
    "users": int(os.environ.get("USERS_PORT", "8001")),
    "reservations": int(os.environ.get("RESERVATIONS_PORT", "8002")),
    "reviews": int(os.environ.get("REVIEWS_PORT", "8003")),
    "comments": int(os.environ.get("COMMENTS_PORT", "8004")),
    "messages": int(os.environ.get("MESSAGES_PORT", "8005")),
    "services": int(os.environ.get("SERVICES_PORT", "8006"))
}

app = FastAPI(
    title="EcoTur API Gateway",
    version="1.0.0",
    docs_url="/docs",
    openapi_url="/openapi.json"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def proxy_request(service_name: str, path: str, request: Request):
    """Envía la solicitud al microservicio correspondiente"""
    if service_name not in MICROSERVICES:
        raise HTTPException(status_code=404, detail=f"Servicio {service_name} no encontrado")
    
    port = MICROSERVICES[service_name]
    url = f"http://localhost:{port}{path}"
    
    try:
        async with httpx.AsyncClient() as client:
            # Preparar headers (excluir host)
            headers = dict(request.headers)
            headers.pop("host", None)
            
            # Proxy la solicitud
            response = await client.request(
                method=request.method,
                url=url,
                headers=headers,
                params=dict(request.query_params),
                content=await request.body(),
                timeout=30.0
            )
            
            # Devolver la respuesta
            return StreamingResponse(
                iter([response.content]),
                status_code=response.status_code,
                headers=dict(response.headers)
            )
    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail=f"Error conectando a {service_name} en puerto {port}: {str(e)}"
        )

@app.get("/")
async def root():
    return {
        "message": "EcoTur API Gateway v1.0.0",
        "port": GATEWAY_PORT,
        "services": {
            name: f"http://localhost:{MICROSERVICES[name]}" 
            for name in MICROSERVICES
        },
        "documentation": "http://localhost:8000/docs"
    }

@app.get("/health")
async def health():
    """Verificar que todos los microservicios estén activos"""
    services_status = {}
    
    for service_name, port in MICROSERVICES.items():
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(f"http://localhost:{port}/", timeout=2)
                services_status[service_name] = {
                    "status": "active" if response.status_code == 200 else "error",
                    "port": port
                }
        except:
            services_status[service_name] = {
                "status": "inactive",
                "port": port
            }
    
    return {
        "gateway": "healthy",
        "port": GATEWAY_PORT,
        "services": services_status
    }

# Proxy de usuarios
@app.api_route("/api/users/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def users_proxy(path_name: str, request: Request):
    return await proxy_request("users", f"/{path_name}", request)

# Proxy de reservaciones
@app.api_route("/api/reservations/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def reservations_proxy(path_name: str, request: Request):
    return await proxy_request("reservations", f"/{path_name}", request)

# Proxy de reseñas
@app.api_route("/api/reviews/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def reviews_proxy(path_name: str, request: Request):
    return await proxy_request("reviews", f"/{path_name}", request)

# Proxy de comentarios
@app.api_route("/api/comments/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def comments_proxy(path_name: str, request: Request):
    return await proxy_request("comments", f"/{path_name}", request)

# Proxy de mensajes
@app.api_route("/api/messages/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def messages_proxy(path_name: str, request: Request):
    return await proxy_request("messages", f"/{path_name}", request)

# Proxy de servicios (ofertas)
@app.api_route("/api/services/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def services_proxy(path_name: str, request: Request):
    return await proxy_request("services", f"/{path_name}", request)

# Ruta raíz con o sin /api/
@app.api_route("/{path_name:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def catch_all(path_name: str, request: Request):
    # Separar la ruta en partes
    parts = [p for p in path_name.split("/") if p]
    if not parts:
        raise HTTPException(status_code=404, detail="Ruta no encontrada")
        
    # Omitir el prefijo "api" si está presente
    if parts[0] == "api":
        parts = parts[1:]
        
    if parts and parts[0] in MICROSERVICES:
        service_name = parts[0]
        sub_path = "/" + "/".join(parts[1:]) if len(parts) > 1 else "/"
        return await proxy_request(service_name, sub_path, request)
    
    raise HTTPException(status_code=404, detail="Ruta no encontrada")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=GATEWAY_PORT)
