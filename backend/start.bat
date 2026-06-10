@echo off
REM Script para iniciar EcoTur API en Windows

echo.
echo ========================================
echo    EcoTur API - Iniciador Rápido
echo ========================================
echo.

REM Verificar Python
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python no está instalado o no está en el PATH
    pause
    exit /b 1
)

cd back-end

echo.
set /p init="¿Inicializar la base de datos con datos de ejemplo? (s/n): "
if /i "%init%"=="s" (
    echo Inicializando base de datos...
    python init_db.py
    echo.
)

REM Iniciar aplicación
echo.
echo ========================================
echo    Iniciando EcoTur API...
echo ========================================
echo.
echo URL de la API: http://localhost:8000/api
echo Swagger UI: http://localhost:8000/api/docs
echo ReDoc: http://localhost:8000/api/redoc
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

C:/Python_3.12.3/python.exe main.py

pause
