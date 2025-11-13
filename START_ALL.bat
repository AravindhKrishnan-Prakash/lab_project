@echo off
title PSG Lab Track - Starting Services

echo ========================================
echo    PSG Lab Track - Starting Services
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if PostgreSQL is running
echo 🔍 Checking PostgreSQL...
pg_isready -U postgres >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  PostgreSQL is not running or not accessible
    echo Please start PostgreSQL service
    pause
    exit /b 1
)

echo ✅ PostgreSQL is running
echo.

REM Start Backend
echo 🚀 Starting Backend Server...
start "PSG Lab Track - Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

REM Start Frontend
echo 🚀 Starting Frontend Server...
start "PSG Lab Track - Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo    Services Started Successfully!
echo ========================================
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:5000
echo.
echo 📧 Test Login Credentials:
echo    Email: principal@psg.edu
echo    Password: password123
echo.
echo Press any key to stop all services...
pause >nul

REM Kill all node processes (stops both servers)
taskkill /F /FI "WindowTitle eq PSG Lab Track - Backend*" >nul 2>nul
taskkill /F /FI "WindowTitle eq PSG Lab Track - Frontend*" >nul 2>nul

echo.
echo ✅ All services stopped
pause
