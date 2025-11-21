@echo off
REM Script de inicio rápido para Task Management API
REM Ejecuta npm install y npm run dev en secuencia

echo.
echo ======================================
echo Task Management API - Inicio Rápido
echo ======================================
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js no está instalado o no está en el PATH
    echo Descargar desde: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js encontrado
node --version
echo.

REM Verificar si npm está instalado
where npm >nul 2>nul
if errorlevel 1 (
    echo ERROR: npm no está instalado
    pause
    exit /b 1
)

echo ✓ npm encontrado
npm --version
echo.

REM Instalar dependencias si node_modules no existe
if not exist node_modules (
    echo Instalando dependencias...
    call npm install
    if errorlevel 1 (
        echo ERROR: Falló la instalación de dependencias
        pause
        exit /b 1
    )
    echo.
)

REM Iniciar el servidor
echo.
echo ======================================
echo Iniciando servidor...
echo ======================================
echo.
echo Servidor disponible en: http://localhost:3000
echo API de tareas en:       http://localhost:3000/api/tasks
echo Health check en:        http://localhost:3000/health
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

call npm run dev

pause
