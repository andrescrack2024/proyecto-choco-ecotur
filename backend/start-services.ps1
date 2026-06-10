# Script para arrancar/parar los microservicios de EcoTur
# Uso: .\start-services.ps1 [all|users|reservations|reviews|comments|messages|services|gateway]

param(
    [string]$service = "all"
)

$projectRoot = $MyInvocation.MyCommandPath
echo $projectRoot
$microservicesDir = ".\back-end\microservices"

# Funciones para arrancar cada servicio
function Start-UsersService {
    Write-Host "Iniciando Users Service en puerto 8001..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\users-service'; python main.py`""
}

function Start-ReservationsService {
    Write-Host "Iniciando Reservations Service en puerto 8002..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\reservations-service'; python main.py`""
}

function Start-ReviewsService {
    Write-Host "Iniciando Reviews Service en puerto 8003..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\reviews-service'; python main.py`""
}

function Start-CommentsService {
    Write-Host "Iniciando Comments Service en puerto 8004..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\comments-service'; python main.py`""
}

function Start-MessagesService {
    Write-Host "Iniciando Messages Service en puerto 8005..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\messages-service'; python main.py`""
}

function Start-ServicesService {
    Write-Host "Iniciando Services (Offerings) Service en puerto 8006..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\services-service'; python main.py`""
}

function Start-Gateway {
    Write-Host "Iniciando API Gateway en puerto 8000..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$($microservicesDir)\api-gateway'; python main.py`""
}

# Opción: arrancar todos los servicios
function Start-AllServices {
    Write-Host "Iniciando TODOS los microservicios y API Gateway..." -ForegroundColor Cyan
    Write-Host "================================================" -ForegroundColor Cyan
    
    Start-UsersService
    Start-Sleep -Seconds 1
    
    Start-ReservationsService
    Start-Sleep -Seconds 1

    Start-ReviewsService
    Start-Sleep -Seconds 1
    
    Start-CommentsService
    Start-Sleep -Seconds 1
    
    Start-MessagesService
    Start-Sleep -Seconds 1
    
    Start-ServicesService
    Start-Sleep -Seconds 1
    
    Start-Gateway
    
    Write-Host ""
    Write-Host "Todos los servicios iniciados:" -ForegroundColor Green
    Write-Host "  - Users Service: http://localhost:8001" -ForegroundColor Green
    Write-Host "  - Reservations Service: http://localhost:8002" -ForegroundColor Green
    Write-Host "  - Reviews Service: http://localhost:8003" -ForegroundColor Green
    Write-Host "  - Comments Service: http://localhost:8004" -ForegroundColor Green
    Write-Host "  - Messages Service: http://localhost:8005" -ForegroundColor Green
    Write-Host "  - Services Service: http://localhost:8006" -ForegroundColor Green
    Write-Host "  - API Gateway: http://localhost:8000" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Documentación:" -ForegroundColor Yellow
    Write-Host "  - Gateway Swagger: http://localhost:8000/docs" -ForegroundColor Yellow
}

# Ejecutar según el argumento
switch ($service.ToLower()) {
    "all" { Start-AllServices }
    "users" { Start-UsersService }
    "reservations" { Start-ReservationsService }
    "reviews" { Start-ReviewsService }
    "comments" { Start-CommentsService }
    "messages" { Start-MessagesService }
    "services" { Start-ServicesService }
    "gateway" { Start-Gateway }
    default {
        Write-Host "Servicio no reconocido: $service" -ForegroundColor Red
        Write-Host ""
        Write-Host "Uso: .\start-services.ps1 [servicio]" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Opciones:" -ForegroundColor Yellow
        Write-Host "  all          - Arrancar TODOS los servicios" -ForegroundColor Yellow
        Write-Host "  users        - Arrancar Users Service" -ForegroundColor Yellow
        Write-Host "  reservations - Arrancar Reservations Service" -ForegroundColor Yellow
        Write-Host "  reviews      - Arrancar Reviews Service" -ForegroundColor Yellow
        Write-Host "  comments     - Arrancar Comments Service" -ForegroundColor Yellow
        Write-Host "  messages     - Arrancar Messages Service" -ForegroundColor Yellow
        Write-Host "  services     - Arrancar Services (Offerings) Service" -ForegroundColor Yellow
        Write-Host "  gateway      - Arrancar API Gateway" -ForegroundColor Yellow
        exit 1
    }
}
