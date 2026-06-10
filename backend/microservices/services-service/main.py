"""
Microservicio de Servicios (Ofertas) - EcoTur
Puerto: 8006 (por defecto, configurable con env var SERVICE_PORT)
"""

import sys
import os
from pathlib import Path

backend_path = Path(__file__).parent.parent.parent
sys.path.insert(0, str(backend_path))

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config.database import database
from services.offerings import router as offerings_router

SERVICE_PORT = int(os.environ.get("SERVICE_PORT", "8006"))
SERVICE_NAME = "Services (Offerings) Service"

app = FastAPI(
    title=SERVICE_NAME,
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

@app.on_event("startup")
async def startup():
    database.connect_db()
    print(f"{SERVICE_NAME} iniciado en puerto {SERVICE_PORT}")
    print("Base de datos conectada")

@app.on_event("shutdown")
async def shutdown():
    database.close_db()
    print(f"{SERVICE_NAME} detenido")

app.include_router(offerings_router, prefix="", tags=["services"])

@app.get("/")
async def health():
    return {
        "service": SERVICE_NAME,
        "status": "healthy",
        "port": SERVICE_PORT,
        "version": "1.0.0"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=SERVICE_PORT)
