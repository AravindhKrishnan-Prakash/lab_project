@echo off
echo 🚀 Setting up PSG Lab Track Backend...

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Check if PostgreSQL is available
echo 🔍 Checking PostgreSQL...
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ PostgreSQL is not installed or not in PATH.
    echo Please install PostgreSQL and add it to your PATH.
    pause
    exit /b 1
)

REM Create database
echo 🗄️  Creating database...
psql -U postgres -c "CREATE DATABASE psg_lab_track;" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Database created successfully
) else (
    echo Database already exists or creation failed
)

REM Run migrations
echo 📊 Running migrations...
call npm run migrate

REM Seed database
echo 🌱 Seeding database...
call npm run seed

echo.
echo ✅ Setup complete!
echo.
echo 📧 Test credentials:
echo    Email: principal@psg.edu ^| Password: password123
echo    Email: hod.cse@psg.edu ^| Password: password123
echo    Email: faculty.cse@psg.edu ^| Password: password123
echo    Email: lab.cse@psg.edu ^| Password: password123
echo.
echo 🚀 Start the server with: npm run dev
pause
