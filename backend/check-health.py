#!/usr/bin/env python3
"""
Script de verificación de salud de los microservicios
Verifica que todos los servicios estén corriendo correctamente
"""

import httpx
import asyncio
import sys

SERVICES = {
    "API Gateway": "http://localhost:8000",
    "Users Service": "http://localhost:8001",
    "Reservations Service": "http://localhost:8002",
    "Reviews Service": "http://localhost:8003",
    "Comments Service": "http://localhost:8004",
    "Messages Service": "http://localhost:8005",
    "Services (Offerings)": "http://localhost:8006",
}

async def check_service(name, url):
    """Verifica un servicio"""
    try:
        async with httpx.AsyncClient(timeout=2) as client:
            response = await client.get(f"{url}/")
            if response.status_code == 200:
                print(f"✅ {name:30} - ACTIVO")
                return True
            else:
                print(f"⚠️  {name:30} - ERROR ({response.status_code})")
                return False
    except Exception as e:
        print(f"❌ {name:30} - INACTIVO ({str(e)[:30]}...)")
        return False

async def main():
    """Verificar todos los servicios"""
    print("\n" + "="*60)
    print("🏥 EcoTur Microservicios - Health Check")
    print("="*60 + "\n")
    
    results = []
    for name, url in SERVICES.items():
        result = await check_service(name, url)
        results.append(result)
    
    print("\n" + "="*60)
    total = len(results)
    active = sum(results)
    print(f"Resumen: {active}/{total} servicios activos")
    print("="*60 + "\n")
    
    if all(results):
        print("✅ TODOS LOS SERVICIOS ESTÁN ACTIVOS")
        print("\n📚 Documentación disponible en:")
        print("  - API Gateway: http://localhost:8000/docs")
        print("  - Frontend: http://localhost:8000/api/index")
        return 0
    else:
        print("⚠️  ALGUNOS SERVICIOS NO ESTÁN ACTIVOS")
        print("\n💡 Para arrancar todos los servicios:")
        print("  - Windows: .\\start-services.ps1 all")
        print("  - Linux/Mac: ./start-services.sh start all")
        return 1

if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
